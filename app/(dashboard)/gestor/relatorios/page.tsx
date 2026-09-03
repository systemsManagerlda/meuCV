/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect,useState } from 'react'
import { Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'
export default function GestorRelatorios(){const [data,setData]=useState<any>(null);useEffect(()=>{curriculumApi.getFinancialReport({}).then(r=>setData(r.data.data)).catch((e:any)=>toast.error(e?.response?.data?.returnMsg||'Erro ao carregar relatório'))},[]);return <div className="space-y-7"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Relatórios</p><h1 className="mt-2 text-4xl font-black">Visão financeira</h1><p className="mt-2 text-[#667085]">Relatório retornado pela rota getFinancialReportCurriculum.</p></div><Card className="rounded-3xl p-6"><div className="flex items-center gap-3"><Icon icon="mdi:finance" className="text-3xl text-[#155bb8]"/><div><p className="font-black">Dados do relatório</p><p className="text-sm text-[#667085]">A resposta abaixo é apresentada diretamente a partir do backend.</p></div></div><pre className="mt-6 overflow-auto rounded-2xl bg-[#f5f8fc] p-5 text-xs leading-6 dark:bg-[#102033]">{data?JSON.stringify(data,null,2):'A carregar...'}</pre></Card></div>}
