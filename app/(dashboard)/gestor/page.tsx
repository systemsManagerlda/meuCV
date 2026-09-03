/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect, useState } from 'react'
import { Button, Card, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { curriculumApi } from '@/lib/curriculumApi'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function GestorDashboard(){
 const {user,isAuthenticated}=useAuthStore(); const router=useRouter(); const [data,setData]=useState<any>(null); const [loading,setLoading]=useState(true)
 useEffect(()=>{if(!isAuthenticated){router.replace('/login');return} if(user?.tipoUsuario!=='gestor'&&user?.tipoUsuario!=='administrador'){router.replace('/cliente');return} if(!user?.userId)return; curriculumApi.getManagerDashboard({userId:user.userId}).then(r=>setData(r.data.data)).catch((e:any)=>toast.error(e?.response?.data?.returnMsg||'Erro ao carregar dashboard')).finally(()=>setLoading(false))},[isAuthenticated,user?.tipoUsuario,user?.userId,router])
 if(loading)return <div className="py-20 text-center text-sm text-[#667085]">A carregar gestão...</div>
 const s=data?.usuarios||{}; const cards=[ ['Utilizadores',s.total??s.totalUsuarios??0,'mdi:account-group-outline'],['Ativos',s.ativos??0,'mdi:account-check-outline'],['CVs',data?.curriculos?.total??0,'mdi:file-document-multiple-outline'],['Downloads',data?.downloads?.total??0,'mdi:download-outline'] ]
 return <div className="space-y-7"><div className="brand-gradient rounded-[30px] p-8 text-white"><p className="text-sm font-bold text-white/70">PAINEL DE GESTÃO</p><h1 className="mt-2 text-4xl font-black">Visão geral da plataforma.</h1><p className="mt-2 max-w-2xl text-white/70">Dados apresentados a partir da rota getDashboardGestorCurriculum.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([label,value,icon])=><Card key={label} className="rounded-3xl border border-[var(--line)] bg-white p-5 dark:bg-[#0c192a]"><div className="flex justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-[#98a2b3]">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf2ff] text-xl text-[#155bb8] dark:bg-[#10294b]"><Icon icon={icon}/></div></div></Card>)}</div><div className="grid gap-6 lg:grid-cols-2"><Card className="rounded-3xl p-6"><h2 className="text-xl font-black">Planos</h2><div className="mt-5 flex flex-wrap gap-2">{(data?.planDistribution||[]).map((x:any)=><Chip key={x._id} variant="soft">{x._id}: {x.total}</Chip>)}</div></Card><Card className="rounded-3xl p-6"><h2 className="text-xl font-black">Modelos mais usados</h2><div className="mt-4 space-y-3">{(data?.modelosMaisUsados||[]).slice(0,5).map((x:any,i:number)=><div key={i} className="flex items-center justify-between rounded-xl bg-[#f5f8fc] p-3 dark:bg-[#102033]"><span className="font-bold">{x.nome||x._id}</span><span className="text-sm font-black text-[#155bb8]">{x.total}</span></div>)}</div></Card></div><div className="flex flex-wrap gap-3"><Button variant="primary" onPress={()=>router.push('/gestor/usuarios')}><Icon icon="mdi:account-group-outline"/> Utilizadores</Button><Button variant="secondary" onPress={()=>router.push('/gestor/relatorios')}><Icon icon="mdi:file-chart-outline"/> Relatórios</Button><Button variant="secondary" onPress={()=>router.push('/gestor/modelos')}><Icon icon="mdi:palette-outline"/> Modelos</Button></div></div>

}
