/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import { useEffect,useState } from 'react'
import { Card } from '@heroui/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
export default function AdminNotificacoes(){const {user}=useAuthStore();const [data,setData]=useState<any>(null);useEffect(()=>{if(user)curriculumApi.getNotifications({userId:user.userId,limit:50,offset:0}).then(r=>setData(r.data.data)).catch(()=>setData(null))},[user?.userId]);return <div className="space-y-7"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Sistema</p><h1 className="mt-2 text-4xl font-black">Notificações</h1></div><Card className="rounded-3xl p-6"><pre className="overflow-auto whitespace-pre-wrap text-xs leading-6">{data?JSON.stringify(data,null,2):'A carregar...'}</pre></Card></div>}
