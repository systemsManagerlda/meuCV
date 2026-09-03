/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useState } from 'react'
import { Button, Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'

const plans = [
  { key: 'basico', name: 'Básico', note: 'Estrutura essencial para criar o seu CV.' },
  { key: 'profissional', name: 'Profissional', note: 'Mais recursos para uma procura ativa.' },
  { key: 'premium', name: 'Premium', note: 'Experiência mais completa da plataforma.' },
  { key: 'empresarial', name: 'Empresarial', note: 'Plano previsto para utilização empresarial.' },
]
export default function PlanosPage() {
  const { user } = useAuthStore(); const [loading, setLoading] = useState('')
  const choose = async (key: string) => { if (!user) return; setLoading(key); try { await curriculumApi.registerPayment({ userId: user.userId, paymentData: { plano: key, status: 'pendente' } }); toast.success('Pedido de pagamento registado. Aguarde confirmação.'); } catch (e: any) { toast.error(e?.response?.data?.returnMsg || 'Não foi possível registar o pedido.') } finally { setLoading('') } }
  return <div className="space-y-8"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Plano e pagamentos</p><h1 className="mt-2 text-4xl font-black">Escolha como quer evoluir.</h1><p className="mt-2 text-[#667085] dark:text-slate-400">O pedido é enviado pela rota de pagamento do seu backend e fica sujeito à confirmação.</p></div><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{plans.map((plan, i) => <Card key={plan.key} className={`rounded-3xl p-6 ${user?.plano === plan.key ? 'border-2 border-[#155bb8]' : 'border border-[var(--line)]'} bg-white dark:bg-[#0c192a]`}><div className="flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf2ff] text-xl text-[#155bb8] dark:bg-[#10294b]"><Icon icon={i === 0 ? 'mdi:leaf' : i === 1 ? 'mdi:briefcase-outline' : i === 2 ? 'mdi:diamond-stone' : 'mdi:office-building-outline'} /></div>{user?.plano === plan.key && <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-black text-[#155bb8]">Atual</span>}</div><h2 className="mt-6 text-2xl font-black">{plan.name}</h2><p className="mt-2 min-h-12 text-sm leading-6 text-[#667085] dark:text-slate-400">{plan.note}</p><Button className="mt-6 w-full" variant={user?.plano === plan.key ? 'secondary' : 'primary'} isDisabled={user?.plano === plan.key || loading === plan.key} onPress={() => choose(plan.key)}>{loading === plan.key ? 'A enviar...' : user?.plano === plan.key ? 'Plano atual' : 'Solicitar plano'}</Button></Card>)}</div></div>
}
