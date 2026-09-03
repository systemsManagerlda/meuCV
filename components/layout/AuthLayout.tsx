'use client'

import { ReactNode } from 'react'
import NextLink from 'next/link'
import Logo from '@/components/brand/Logo'
import ThemeToggle from '@/components/common/ThemeToggle'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] dark:bg-[#07111f]">
      <div className="absolute inset-0 soft-grid opacity-70" />
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#155bb8]/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#0c3f83]/10 blur-3xl" />
      <header className="relative z-10 flex items-center justify-between px-5 py-5 lg:px-10">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="relative z-10 flex min-h-[calc(100vh-90px)] items-center justify-center px-4 pb-10">
        <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_460px]">
          <section className="hidden lg:block">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#155bb8]/15 bg-white/80 px-4 py-2 text-sm font-bold text-[#155bb8] dark:bg-[#0d1c30]">
              <span className="h-2 w-2 rounded-full bg-[#155bb8]" /> Plataforma profissional de currículos
            </span>
            <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-[#101828] dark:text-white">Seu próximo passo profissional começa com um <span className="brand-text">CV mais forte.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#667085] dark:text-slate-400">Organize sua experiência, formação e competências num currículo moderno, estruturado pelo seu perfil e pelos recursos disponíveis no seu plano.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-[#344054] dark:text-slate-300">
              {['Modelos profissionais', 'IA para textos', 'Gestão de versões', 'Exportação e partilha'].map(item => <span key={item} className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 dark:bg-[#0d1c30]">✓ {item}</span>)}
            </div>
          </section>
          <section>{children}</section>
        </div>
      </main>
      <footer className="relative z-10 pb-6 text-center text-xs text-[#98a2b3]">© {new Date().getFullYear()} MeuCV · <NextLink href="/privacidade" className="hover:text-[#155bb8]">Privacidade</NextLink> · <NextLink href="/termos" className="hover:text-[#155bb8]">Termos</NextLink></footer>
    </div>
  )
}
