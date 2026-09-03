'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button, Card, Input, Link } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi, type CreateUserPayload } from '@/lib/curriculumApi'
import Logo from '@/components/brand/Logo'

type Gender = NonNullable<CreateUserPayload['genero']>
type Availability = 'idle' | 'available' | 'unavailable'

export default function RegisterForm() {
  const router = useRouter()
  const { register, isLoading } = useAuthStore()

  const [form, setForm] = useState({
    nomeCompleto: '',
    email: '',
    username: '',
    telefone: '',
    password: '',
    confirmPassword: '',
    genero: 'prefiro_nao_dizer' as Gender,
    terms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [usernameAvailability, setUsernameAvailability] = useState<Availability>('idle')
  const [emailAvailability, setEmailAvailability] = useState<Availability>('idle')

  const passwordScore = useMemo(() => {
    let score = 0
    if (form.password.length >= 6) score++
    if (/[A-Z]/.test(form.password)) score++
    if (/[0-9]/.test(form.password)) score++
    if (/[^A-Za-z0-9]/.test(form.password)) score++
    return score
  }, [form.password])

  useEffect(() => {
    if (form.username.trim().length < 3) return
    const timer = window.setTimeout(async () => {
      try {
        const response = await curriculumApi.checkUsername({ username: form.username.trim() })
        setUsernameAvailability(response.data.data.disponivel ? 'available' : 'unavailable')
      } catch {
        setUsernameAvailability('idle')
      }
    }, 550)

    return () => window.clearTimeout(timer)
  }, [form.username])

  useEffect(() => {
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return
    const timer = window.setTimeout(async () => {
      try {
        const response = await curriculumApi.checkEmail({ email: form.email.trim().toLowerCase() })
        setEmailAvailability(response.data.data.disponivel ? 'available' : 'unavailable')
      } catch {
        setEmailAvailability('idle')
      }
    }, 550)

    return () => window.clearTimeout(timer)
  }, [form.email])

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    if (field === 'username') setUsernameAvailability('idle')
    if (field === 'email') setEmailAvailability('idle')
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous }
        delete next[field]
        return next
      })
    }
  }

  const validate = () => {
    const next: Record<string, string> = {}

    if (form.nomeCompleto.trim().length < 3) next.nomeCompleto = 'Informe o seu nome completo.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Informe um email válido.'
    if (form.username.trim().length < 3) next.username = 'O usuário deve ter pelo menos 3 caracteres.'
    if (usernameAvailability === 'unavailable') next.username = 'Este usuário já está em uso.'
    if (form.telefone.trim().length < 7) next.telefone = 'Informe um telefone válido.'
    if (form.password.length < 6) next.password = 'A senha deve ter pelo menos 6 caracteres.'
    if (form.password !== form.confirmPassword) next.confirmPassword = 'As senhas não coincidem.'
    if (!form.terms) next.terms = 'Aceite os Termos de Uso e a Política de Privacidade.'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    try {
      await register({
        nomeCompleto: form.nomeCompleto.trim(),
        contato: {
          email: form.email.trim().toLowerCase(),
          telefone: form.telefone.trim(),
        },
        usuario: {
          username: form.username.trim(),
          password: form.password,
        },
        genero: form.genero,
      })

      const user = useAuthStore.getState().user
      if (user?.tipoUsuario === 'administrador') router.push('/admin')
      else if (user?.tipoUsuario === 'gestor') router.push('/gestor')
      else router.push('/cliente')
    } catch (error) {
      setErrors({ form: error instanceof Error ? error.message : 'Não foi possível criar a conta.' })
    }
  }

  return (
    <Card className="w-full max-w-[560px] overflow-hidden rounded-[30px] border border-[#dfe7f2] bg-white shadow-[0_30px_80px_rgba(12,63,131,0.14)] dark:border-[#20324a] dark:bg-[#0b1728]">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#155bb8] via-[#2878dc] to-[#0c3f83]" />

      <Card.Header className="px-7 pb-4 pt-7 sm:px-9 sm:pt-9">
        <div className="flex w-full items-start justify-between gap-4">
          <div>
            <Logo compact />
            <div className="mt-6">
              <Card.Title className="text-2xl font-black tracking-tight text-[#111827] dark:text-white sm:text-3xl">
                Crie o seu MeuCV
              </Card.Title>
              <Card.Description className="mt-2 max-w-lg text-sm leading-6 text-[#667085] dark:text-slate-400">
                Comece gratuitamente e transforme as suas experiências em um currículo profissional, organizado e pronto para oportunidades.
              </Card.Description>
            </div>
          </div>
          <div className="hidden rounded-2xl bg-[#eaf2ff] p-3 text-[#155bb8] dark:bg-[#10294b] sm:block">
            <Icon icon="mdi:rocket-launch-outline" className="text-2xl" />
          </div>
        </div>
      </Card.Header>

      <Card.Content className="px-7 pb-8 sm:px-9 sm:pb-9">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nome completo" icon="mdi:account-outline" error={errors.nomeCompleto}>
              <Input value={form.nomeCompleto} onChange={(e) => update('nomeCompleto', e.target.value)} placeholder="Ex.: João Manuel" autoComplete="name" className="w-full pl-10" />
            </Field>

            <Field label="Telefone" icon="mdi:phone-outline" error={errors.telefone}>
              <Input value={form.telefone} onChange={(e) => update('telefone', e.target.value)} placeholder="Ex.: +258 84 000 0000" autoComplete="tel" className="w-full pl-10" />
            </Field>
          </div>

          <Field label="Email" icon="mdi:email-outline" error={errors.email} status={emailAvailability}>
            <Input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="seuemail@exemplo.com" type="email" autoComplete="email" className="w-full pl-10 pr-11" />
          </Field>

          <Field label="Nome de usuário" icon="mdi:at" error={errors.username} status={usernameAvailability}>
            <Input value={form.username} onChange={(e) => update('username', e.target.value.replace(/\s/g, ''))} placeholder="Escolha um username" autoComplete="username" className="w-full pl-10 pr-11" />
          </Field>

          <div>
            <div className="mb-2 text-sm font-bold text-[#344054] dark:text-slate-200">Gênero</div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['masculino', 'Masculino', 'mdi:gender-male'],
                ['feminino', 'Feminino', 'mdi:gender-female'],
                ['outro', 'Outro', 'mdi:account-question-outline'],
                ['prefiro_nao_dizer', 'Não informar', 'mdi:eye-off-outline'],
              ].map(([value, label, icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => update('genero', value)}
                  className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-semibold transition ${form.genero === value ? 'border-[#155bb8] bg-[#eaf2ff] text-[#155bb8] dark:bg-[#10294b]' : 'border-[#dfe7f2] text-[#667085] hover:border-[#9bb9e5] dark:border-[#20324a] dark:text-slate-400'}`}
                >
                  <Icon icon={icon} className="text-base" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Senha" icon="mdi:lock-outline" error={errors.password}>
              <div className="relative">
                <Input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="Mínimo de 6 caracteres" autoComplete="new-password" className="w-full pl-10 pr-12" />
                <PasswordToggle visible={showPassword} onPress={() => setShowPassword((value) => !value)} />
              </div>
            </Field>

            <Field label="Confirmar senha" icon="mdi:lock-check-outline" error={errors.confirmPassword}>
              <div className="relative">
                <Input type={showConfirmPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} placeholder="Repita a senha" autoComplete="new-password" className="w-full pl-10 pr-12" />
                <PasswordToggle visible={showConfirmPassword} onPress={() => setShowConfirmPassword((value) => !value)} />
              </div>
            </Field>
          </div>

          <div className="rounded-2xl border border-[#dfe7f2] bg-[#f8fbff] p-4 dark:border-[#20324a] dark:bg-[#0e2035]">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#667085] dark:text-slate-400">
              <span>Força da senha</span>
              <span>{passwordScore < 2 ? 'Fraca' : passwordScore < 4 ? 'Boa' : 'Forte'}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className={`h-1.5 rounded-full ${item < passwordScore ? 'bg-[#155bb8]' : 'bg-[#dfe7f2] dark:bg-[#263b55]'}`} />
              ))}
            </div>
            <p className="mt-2 text-xs text-[#98a2b3]">Use letras maiúsculas, números e símbolos para aumentar a segurança.</p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-transparent p-2 transition hover:bg-[#f8fbff] dark:hover:bg-[#0e2035]">
            <input type="checkbox" checked={form.terms} onChange={(e) => update('terms', e.target.checked)} className="mt-1 h-4 w-4 accent-[#155bb8]" />
            <span className="text-xs leading-5 text-[#667085] dark:text-slate-400">
              Concordo com os <Link href="/termos" className="font-bold text-[#155bb8]">Termos de Uso</Link> e com a <Link href="/privacidade" className="font-bold text-[#155bb8]">Política de Privacidade</Link>.
            </span>
          </label>

          {errors.terms && <p className="text-xs font-semibold text-red-600">{errors.terms}</p>}
          {errors.form && (
            <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <Icon icon="mdi:alert-circle-outline" className="mt-0.5 shrink-0 text-lg" />
              <span>{errors.form}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isPending={isLoading}
            className="h-12 rounded-2xl bg-[#155bb8] font-bold shadow-[0_12px_28px_rgba(21,91,184,0.24)] hover:bg-[#0c3f83]"
          >
            <span>{isLoading ? 'A criar a sua conta...' : 'Criar a minha conta'}</span>
            {!isLoading && <Icon icon="mdi:arrow-right" className="text-xl" />}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#667085] dark:text-slate-400">
          Já tem uma conta?{' '}
          <Link href="/login" className="font-bold text-[#155bb8] hover:underline">Entrar agora</Link>
        </p>
      </Card.Content>
    </Card>
  )
}

function Field({ label, icon, children, error, status }: { label: string; icon: string; children: React.ReactNode; error?: string; status?: Availability }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-bold text-[#344054] dark:text-slate-200">{label}</label>
        {status === 'available' && <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600"><Icon icon="mdi:check-circle" />Disponível</span>}
        {status === 'unavailable' && <span className="flex items-center gap-1 text-[11px] font-bold text-red-600"><Icon icon="mdi:close-circle" />Indisponível</span>}
      </div>
      <div className="relative">
        <Icon icon={icon} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-lg text-[#98a2b3]" />
        {children}
      </div>
      {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
    </div>
  )
}

function PasswordToggle({ visible, onPress }: { visible: boolean; onPress: () => void }) {
  return (
    <button type="button" onClick={onPress} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#667085] hover:bg-[#eaf2ff] hover:text-[#155bb8] dark:hover:bg-[#10294b]" aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}>
      <Icon icon={visible ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} className="text-xl" />
    </button>
  )
}
