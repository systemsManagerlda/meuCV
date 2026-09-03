'use client'

import NextLink from 'next/link'
import { Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { usePathname, useRouter } from 'next/navigation'
import Logo from '@/components/brand/Logo'
import ThemeToggle from './ThemeToggle'
import { useAuthStore } from '@/store/authStore'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()
  const links = [
    ['Recursos', '#recursos'],
    ['Como funciona', '#como-funciona'],
    ['Planos', '#planos'],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/85 backdrop-blur-xl dark:bg-[#07111f]/85">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <NextLink key={href} href={href} className="rounded-xl px-4 py-2 text-sm font-semibold text-[#667085] transition hover:bg-[#eaf2ff] hover:text-[#155bb8] dark:text-slate-300 dark:hover:bg-[#10294b]">
              {label}
            </NextLink>
          ))}
          <NextLink href="/sobre" className="rounded-xl px-4 py-2 text-sm font-semibold text-[#667085] transition hover:bg-[#eaf2ff] hover:text-[#155bb8] dark:text-slate-300 dark:hover:bg-[#10294b]">Sobre</NextLink>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isAuthenticated ? (
            <Button variant="primary" onPress={() => router.push(user?.tipoUsuario === 'administrador' ? '/admin' : user?.tipoUsuario === 'gestor' ? '/gestor' : '/cliente')}>
              <Icon icon="mdi:view-dashboard-outline" /> Dashboard
            </Button>
          ) : (
            <>
              <NextLink href="/login" className="hidden sm:block"><Button variant="ghost">Entrar</Button></NextLink>
              <NextLink href="/register"><Button variant="primary">Criar meu CV</Button></NextLink>
            </>
          )}
        </div>
      </div>
      {pathname === '/' && <div className="h-px bg-gradient-to-r from-transparent via-[#155bb8]/30 to-transparent" />}
    </header>
  )
}
