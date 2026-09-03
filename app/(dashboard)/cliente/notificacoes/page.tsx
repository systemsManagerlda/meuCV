/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import { useEffect, useState } from 'react'
import { Button, Card, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'

export default function NotificacoesPage() {
  const { user } = useAuthStore()
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    if (!user) return
    setLoading(true)
    try {
      const r = await curriculumApi.getNotifications({ userId: user.userId, limit: 50, offset: 0 })
      const d: any = r.data.data
      setItems(d?.notificacoes || d?.list || d || [])
    } catch (e: any) {
      toast.error(e?.response?.data?.returnMsg || 'Erro ao carregar notificações')
    } finally { setLoading(false) }
  }
  useEffect(() => {
    const timer = setTimeout(() => { void load() }, 0)
    return () => clearTimeout(timer)
  }, [user?.userId])

  const read = async (id: string) => { if (!user) return; try { await curriculumApi.markNotificationRead({ userId: user.userId, notificacaoId: id }); await load() } catch (e: any) { toast.error(e?.response?.data?.returnMsg || 'Erro ao marcar notificação') } }
  const all = async () => { if (!user) return; try { await curriculumApi.markAllNotificationsRead({ userId: user.userId }); await load(); toast.success('Notificações marcadas como lidas') } catch (e: any) { toast.error(e?.response?.data?.returnMsg || 'Erro') } }

  return <div className="space-y-7"><div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Central de avisos</p><h1 className="mt-2 text-4xl font-black">Notificações</h1><p className="mt-2 text-[#667085]">Acompanhe os eventos da sua conta.</p></div><Button variant="secondary" onPress={all}><Icon icon="mdi:check-all" /> Marcar todas como lidas</Button></div><Card className="rounded-3xl border border-[var(--line)] bg-white p-3 dark:bg-[#0c192a]">{loading ? <div className="py-16 text-center text-sm text-[#667085]">A carregar notificações...</div> : items.length === 0 ? <div className="py-16 text-center"><Icon icon="mdi:bell-off-outline" className="mx-auto text-5xl text-[#155bb8]" /><p className="mt-4 font-black">Sem notificações</p></div> : <div>{items.map((n, i) => <div key={n.notificacaoId || i} className={`flex gap-4 rounded-2xl p-4 ${!n.lida ? 'bg-[#f3f7fd] dark:bg-[#102033]' : ''}`}><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#155bb8] dark:bg-[#10294b]"><Icon icon={n.icone || 'mdi:bell-outline'} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="font-black">{n.titulo || 'Notificação'}</p>{n.prioridade && <Chip size="sm" variant="soft">{n.prioridade}</Chip>}</div><p className="mt-1 text-sm leading-6 text-[#667085] dark:text-slate-400">{n.mensagem || ''}</p><p className="mt-2 text-xs text-[#98a2b3]">{n.data ? new Date(n.data).toLocaleString('pt-PT') : ''}</p></div>{!n.lida && n.notificacaoId && <Button size="sm" variant="ghost" onPress={() => read(n.notificacaoId)}>Ler</Button>}</div>)}</div>}</Card></div>
}
