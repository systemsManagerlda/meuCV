/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card, Input } from '@heroui/react'
import { Icon } from '@iconify/react'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'

export default function RecuperarSenha() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [verificationId, setVerificationId] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const request = async () => {
    setLoading(true)
    try {
      const r = await curriculumApi.requestPasswordReset({ email })
      const data = r.data.data as any
      setVerificationId(data?.verificationId || '')
      setStep(2)
      toast.success('Código solicitado')
    } catch (e: any) {
      toast.error(e?.response?.data?.returnMsg || 'Não foi possível solicitar o código')
    } finally { setLoading(false) }
  }

  const verify = async () => {
    setLoading(true)
    try {
      await curriculumApi.verifyPasswordResetCode({ email, code, verificationId })
      setStep(3)
      toast.success('Código validado')
    } catch (e: any) {
      toast.error(e?.response?.data?.returnMsg || 'Código inválido')
    } finally { setLoading(false) }
  }

  const reset = async () => {
    setLoading(true)
    try {
      await curriculumApi.resetPassword({ email, newPassword: password, verificationId })
      toast.success('Senha redefinida com sucesso')
      router.push('/login')
    } catch (e: any) {
      toast.error(e?.response?.data?.returnMsg || 'Não foi possível redefinir a senha')
    } finally { setLoading(false) }
  }

  return <div className="grid min-h-screen place-items-center bg-[var(--background)] px-4">
    <Card className="w-full max-w-lg rounded-3xl border border-[var(--line)] bg-white p-7 dark:bg-[#0c192a]">
      <div className="text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eaf2ff] text-2xl text-[#155bb8] dark:bg-[#10294b]"><Icon icon="mdi:lock-reset" /></div><h1 className="mt-5 text-2xl font-black">Recuperar palavra-passe</h1><p className="mt-2 text-sm text-[#667085]">Fluxo ligado às rotas de recuperação fornecidas.</p></div>
      <div className="mt-7 space-y-4">
        {step === 1 && <><label className="grid gap-2 text-sm font-bold">Email<Input type="email" value={email} onChange={e => setEmail(e.target.value)} /></label><Button className="w-full" variant="primary" isDisabled={!email || loading} onPress={request}>{loading ? 'A enviar...' : 'Enviar código'}</Button></>}
        {step === 2 && <><label className="grid gap-2 text-sm font-bold">Código<Input value={code} onChange={e => setCode(e.target.value)} /></label><label className="grid gap-2 text-sm font-bold">Verification ID<Input value={verificationId} onChange={e => setVerificationId(e.target.value)} /></label><Button className="w-full" variant="primary" isDisabled={!code || !verificationId || loading} onPress={verify}>{loading ? 'A validar...' : 'Validar código'}</Button></>}
        {step === 3 && <><label className="grid gap-2 text-sm font-bold">Nova palavra-passe<Input type="password" value={password} onChange={e => setPassword(e.target.value)} /></label><Button className="w-full" variant="primary" isDisabled={password.length < 6 || loading} onPress={reset}>{loading ? 'A guardar...' : 'Redefinir palavra-passe'}</Button></>}
      </div>
      <a href="/login" className="mt-6 block text-center text-sm font-black text-[#155bb8]">Voltar ao login</a>
    </Card>
  </div>
}
