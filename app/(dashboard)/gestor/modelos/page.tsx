/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect,useState } from 'react'
import { Card,Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { curriculumApi } from '@/lib/curriculumApi'
import toast from 'react-hot-toast'
export default function GestorModelos(){const [data,setData]=useState<any[]>([]);useEffect(()=>{curriculumApi.getModelsReport().then(r=>{const d:any=r.data.data;setData(d?.modelos||d?.list||d||[])}).catch((e:any)=>toast.error(e?.response?.data?.returnMsg||'Erro ao carregar modelos'))},[]);return <div className="space-y-7"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Catálogo</p><h1 className="mt-2 text-4xl font-black">Modelos</h1><p className="mt-2 text-[#667085]">Dados obtidos por getModelosReportCurriculum.</p></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{data.length?data.map((x,i)=><Card key={i} className="rounded-3xl p-6"><Icon icon="mdi:palette-outline" className="text-3xl text-[#155bb8]"/><h2 className="mt-4 font-black">{x.nome||x.modeloNome||x._id||`Modelo ${i+1}`}</h2><div className="mt-3 flex flex-wrap gap-2"><Chip size="sm" variant="soft">Uso: {x.total??x.uso??0}</Chip>{x.isPremium&&<Chip size="sm">Premium</Chip>}</div></Card>):<Card className="rounded-3xl p-10 text-center md:col-span-2 lg:col-span-3"><Icon icon="mdi:palette-swatch-outline" className="mx-auto text-5xl text-[#155bb8]"/><p className="mt-4 font-black">Nenhum modelo retornado pelo backend.</p></Card>}</div></div>}
