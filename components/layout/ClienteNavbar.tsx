'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import NextLink from 'next/link'
import Logo from '@/components/brand/Logo'
import ThemeToggle from '@/components/common/ThemeToggle'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const items = [
  ['Dashboard', '/cliente', 'mdi:view-dashboard-outline'],
  ['Meus CVs', '/cliente/meus-cvs', 'mdi:file-document-multiple-outline'],
  ['Criar CV', '/cliente/criar-cv', 'mdi:plus-circle-outline'],
  ['Plano', '/cliente/planos', 'mdi:credit-card-outline'],
  ['Notificações', '/cliente/notificacoes', 'mdi:bell-outline'],
]

export default function ClienteNavbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const active = (href: string) => href === '/cliente' ? pathname === href : pathname.startsWith(href)

  const handleLogout = async () => { await logout(); toast.success('Sessão terminada'); router.push('/') }

  return <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/90 backdrop-blur-xl dark:bg-[#07111f]/90"><div className="mx-auto flex h-[74px] max-w-[1500px] items-center gap-4 px-4 lg:px-7"><Logo href="/cliente" compact /><div className="hidden h-8 w-px bg-[var(--line)] lg:block" /><nav className="hidden flex-1 items-center gap-1 lg:flex">{items.map(([label, href, icon]) => <NextLink key={href} href={href} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${active(href) ? 'bg-[#eaf2ff] text-[#155bb8] dark:bg-[#10294b] dark:text-[#78aefc]' : 'text-[#667085] hover:bg-[#f2f4f7] dark:text-slate-300 dark:hover:bg-[#0d1c30]'}`}><Icon icon={icon} className="text-lg" />{label}</NextLink>)}</nav><div className="ml-auto flex items-center gap-2"><div className="hidden items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 sm:flex"><span className="h-2 w-2 rounded-full bg-[#155bb8]" /><span className="text-xs font-bold uppercase text-[#667085]">{user?.plano || 'basico'}</span></div><ThemeToggle /><Button variant="ghost" isIconOnly aria-label="Perfil" onPress={() => router.push('/cliente/perfil')}><Icon icon="mdi:account-circle-outline" className="text-2xl" /></Button><Button variant="ghost" isIconOnly aria-label="Sair" onPress={handleLogout}><Icon icon="mdi:logout" className="text-xl" /></Button></div></div><div className="overflow-x-auto border-t border-[var(--line)] lg:hidden"><nav className="flex min-w-max gap-1 px-3 py-2">{items.map(([label, href, icon]) => <NextLink key={href} href={href} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${active(href) ? 'bg-[#eaf2ff] text-[#155bb8]' : 'text-[#667085]'}`}><Icon icon={icon} />{label}</NextLink>)}</nav></div></header>
}
