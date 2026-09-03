'use client'

import { useEffect, useState } from 'react'
import { Button, Card, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useCurriculumStore } from '@/store/curriculumStore'
import { curriculumApi } from '@/lib/curriculumApi'

export default function ClienteDashboard() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { curriculos, fetchCurriculos, isLoading } = useCurriculumStore()
  const [dashboard, setDashboard] = useState<Record<string, unknown> | null>(null)

  useEffect(() => {
    if (!user?.userId) return
    fetchCurriculos()
    curriculumApi.getClientDashboard({ userId: user.userId }).then(r => setDashboard((r.data.data || {}) as Record<string, unknown>)).catch(() => setDashboard(null))
  }, [user?.userId, fetchCurriculos])

  if (!user) return null
  const resumo = (dashboard?.resumo || dashboard?.metricas || dashboard || {}) as Record<string, unknown>
  const getNum = (key: string, fallback: number) => typeof resumo[key] === 'number' ? resumo[key] as number : fallback

  const stats = [
    ['Currículos', getNum('totalCurriculosCriados', curriculos.length), 'mdi:file-document-multiple-outline'],
    ['Downloads restantes', user.downloadsRestantes, 'mdi:download-outline'],
    ['Visualizações', getNum('totalVisualizacoes', 0), 'mdi:eye-outline'],
    ['Pontos', user.pontos, 'mdi:star-four-points-outline'],
  ]

  return <div className="space-y-7">
    <section className="brand-gradient relative overflow-hidden rounded-[30px] p-7 text-white shadow-2xl shadow-[#155bb8]/15 md:p-9"><div className="absolute -right-16 -top-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" /><div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><div className="flex items-center gap-2 text-sm font-bold text-white/75"><span className="h-2 w-2 rounded-full bg-white" /> Área do candidato</div><h1 className="mt-3 text-3xl font-black md:text-4xl">Olá, {user.nomeCompleto.split(' ')[0]}.</h1><p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Acompanhe os seus currículos, melhore o conteúdo e mantenha o seu perfil profissional atualizado.</p></div><Button size="lg" className="bg-white font-black text-[#155bb8]" onPress={() => router.push('/cliente/criar-cv')}><Icon icon="mdi:plus" /> Novo currículo</Button></div></section>
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([label, value, icon]) => <Card key={label} className="rounded-3xl border border-[var(--line)] bg-white p-5 dark:bg-[#0c192a]"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-[#98a2b3]">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf2ff] text-xl text-[#155bb8] dark:bg-[#10294b]"><Icon icon={String(icon)} /></div></div></Card>)}</section>
    <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <Card className="rounded-3xl border border-[var(--line)] bg-white p-6 dark:bg-[#0c192a]"><div className="flex items-center justify-between"><div><h2 className="text-xl font-black">Os seus currículos</h2><p className="mt-1 text-sm text-[#667085] dark:text-slate-400">Acesso rápido aos documentos mais recentes.</p></div><NextLink href="/cliente/meus-cvs" className="text-sm font-black text-[#155bb8]">Ver todos →</NextLink></div><div className="mt-6 space-y-3">{isLoading ? <div className="py-12 text-center text-sm text-[#667085]">A carregar...</div> : curriculos.slice(0, 4).map(cv => <div key={cv.curriculoId} className="flex flex-col gap-4 rounded-2xl border border-[var(--line)] p-4 transition hover:border-[#155bb8]/30 hover:bg-[#f8fbff] dark:hover:bg-[#0d1c30] sm:flex-row sm:items-center"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#155bb8] dark:bg-[#10294b]"><Icon icon="mdi:file-account-outline" className="text-xl" /></div><div className="min-w-0 flex-1"><p className="truncate font-black">{cv.titulo}</p><p className="mt-1 text-xs text-[#667085]">{cv.modeloNome || cv.modelo} · versão {cv.versao}</p></div><Chip size="sm" variant="soft">{cv.status}</Chip><Button variant="secondary" size="sm" onPress={() => router.push(`/cliente/curriculo/${cv.curriculoId}`)}>Abrir</Button></div>)}{!isLoading && curriculos.length === 0 && <div className="rounded-2xl border border-dashed border-[#c9d6e8] py-12 text-center"><Icon icon="mdi:file-plus-outline" className="mx-auto text-4xl text-[#155bb8]" /><p className="mt-3 font-black">Ainda não tem currículos</p><p className="mt-1 text-sm text-[#667085]">Crie o primeiro e comece a preencher o seu perfil.</p><Button className="mt-5" variant="primary" onPress={() => router.push('/cliente/criar-cv')}>Criar primeiro CV</Button></div>}</div></Card>
      <div className="space-y-6"><Card className="rounded-3xl border border-[var(--line)] bg-white p-6 dark:bg-[#0c192a]"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-[#98a2b3]">Plano atual</p><h3 className="mt-2 text-2xl font-black capitalize">{user.plano}</h3></div><Icon icon="mdi:shield-check-outline" className="text-3xl text-[#155bb8]" /></div><div className="mt-5 rounded-2xl bg-[#f4f7fb] p-4 dark:bg-[#102033]"><p className="text-xs text-[#667085]">Downloads restantes</p><p className="mt-1 text-xl font-black">{user.downloadsRestantes}</p></div><NextLink href="/cliente/planos" className="mt-4 block text-sm font-black text-[#155bb8]">Ver opções de plano →</NextLink></Card><Card className="rounded-3xl border border-[var(--line)] bg-white p-6 dark:bg-[#0c192a]"><p className="text-xs font-bold uppercase tracking-wider text-[#98a2b3]">Atalhos</p><div className="mt-4 grid gap-2">{[['/cliente/perfil','mdi:account-outline','Meu perfil'],['/cliente/notificacoes','mdi:bell-outline','Notificações'],['/cliente/configuracoes','mdi:cog-outline','Configurações'],['/cliente/ajuda','mdi:help-circle-outline','Ajuda']].map(([href, icon, label]) => <NextLink key={href} href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold hover:bg-[#f2f6fb] dark:hover:bg-[#102033]"><Icon icon={icon} className="text-xl text-[#155bb8]" />{label}<Icon icon="mdi:chevron-right" className="ml-auto text-[#98a2b3]" /></NextLink>)}</div></Card></div>
    </div>
  </div>
}
