/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect,useState } from 'react'
import { Card,Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { curriculumApi } from '@/lib/curriculumApi'
export default function AdminModelos(){const [data,setData]=useState<any[]>([]);useEffect(()=>{curriculumApi.getModelsReport().then(r=>{const d:any=r.data.data;setData(d?.modelos||d?.list||d||[])}).catch(()=>setData([]))},[]);return <div className="space-y-7"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Catálogo</p><h1 className="mt-2 text-4xl font-black">Modelos</h1></div><div className="grid gap-4 md:grid-cols-3">{data.map((x,i)=><Card key={i} className="rounded-3xl p-6"><Icon icon="mdi:palette-outline" className="text-3xl text-[#155bb8]"/><h2 className="mt-4 font-black">{x.nome||x.modeloNome||x._id||`Modelo ${i+1}`}</h2><Chip className="mt-4" size="sm" variant="soft">{x.total??x.uso??0} utilizações</Chip></Card>)}{!data.length&&<Card className="rounded-3xl p-10 text-center md:col-span-3"><p className="font-black">O backend não devolveu modelos neste momento.</p></Card>}</div></div>}
