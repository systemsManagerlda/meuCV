/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import { useEffect, useState } from 'react'
import { Card, Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'

export default function AdminPagamentos() {
  const { user } = useAuthStore()
  const [data, setData] = useState<any>(null)
  const load = async () => { if (!user) return; try { const r = await curriculumApi.getPendingPayments({ userId: user.userId }); setData(r.data.data) } catch (e: any) { toast.error(e?.response?.data?.returnMsg || 'Erro ao carregar pagamentos') } }
  useEffect(() => { const t = setTimeout(() => { void load() }, 0); return () => clearTimeout(t)
  }, [user?.userId])
  return <div className="space-y-7"><div className="flex items-center justify-between"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Financeiro</p><h1 className="mt-2 text-4xl font-black">Pagamentos pendentes</h1><p className="mt-2 text-[#667085]">Fila obtida por getPendingPaymentsCurriculum.</p></div><Button variant="secondary" onPress={load}><Icon icon="mdi:refresh" /> Atualizar</Button></div><Card className="rounded-3xl p-6"><pre className="overflow-auto whitespace-pre-wrap rounded-2xl bg-[#f5f8fc] p-5 text-xs leading-6 dark:bg-[#102033]">{data ? JSON.stringify(data, null, 2) : 'A carregar...'}</pre></Card></div>
}
