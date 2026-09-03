/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect, useState } from 'react'
import { Card, Input, Button, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'

export default function GestorUsuarios() {
  const { user } = useAuthStore()
  const [q, setQ] = useState('')
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.userId) return
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const r = await curriculumApi.getUsers({ tipoUsuario: 'cliente', curPage: 1, pageSize: 100, nome: q })
        setRows(((r.data.data as any)?.list) || [])
      } catch (e: any) {
        toast.error(e?.response?.data?.returnMsg || 'Erro ao carregar utilizadores')
      } finally {
        setLoading(false)
      }
    }, 250)
    return () => clearTimeout(timer)
  }, [user?.userId, q])

  return (
    <div className="space-y-7">
      <div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Gestão</p><h1 className="mt-2 text-4xl font-black">Utilizadores</h1><p className="mt-2 text-[#667085]">Lista obtida pela rota getUserListCurriculum.</p></div>
      <Card className="rounded-3xl p-5">
        <Input placeholder="Pesquisar por nome..." value={q} onChange={e => setQ(e.target.value)}  />
        <div className="mt-5 space-y-2">
          {loading ? <p className="py-10 text-center text-sm text-[#667085]">A carregar...</p> : rows.map((x, i) => (
            <div key={x.userId || i} className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] p-4 md:flex-row md:items-center">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf2ff] text-[#155bb8]"><Icon icon="mdi:account-outline" /></div>
              <div className="flex-1"><p className="font-black">{x.nomeCompleto || 'Sem nome'}</p><p className="text-xs text-[#667085]">{x.matricula || '—'} · {x.contato?.email || x.email || '—'}</p></div>
              <Chip size="sm" variant="soft">{x.ativo === false ? 'Inativo' : 'Ativo'}</Chip>
              <Button size="sm" variant="secondary" onPress={async () => { try { await curriculumApi.getUserDetail({ userId: x.userId }); toast.success('Detalhes consultados') } catch (e: any) { toast.error(e?.response?.data?.returnMsg || 'Erro') } }}>Detalhes</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
