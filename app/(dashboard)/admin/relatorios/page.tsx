/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect,useState } from 'react'
import { Card } from '@heroui/react'
import { curriculumApi } from '@/lib/curriculumApi'
export default function AdminRelatorios(){const [data,setData]=useState<any>(null);useEffect(()=>{curriculumApi.getFinancialReport({}).then(r=>setData(r.data.data)).catch(()=>setData({erro:'Não foi possível carregar o relatório'}))},[]);return <div className="space-y-7"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Relatórios</p><h1 className="mt-2 text-4xl font-black">Relatório financeiro</h1></div><Card className="rounded-3xl p-6"><pre className="overflow-auto whitespace-pre-wrap rounded-2xl bg-[#f5f8fc] p-5 text-xs leading-6 dark:bg-[#102033]">{data?JSON.stringify(data,null,2):'A carregar...'}</pre></Card></div>}
