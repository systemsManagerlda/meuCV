'use client'

import { ReactNode } from 'react'
import { Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useTheme } from 'next-themes'
import Logo from '@/components/brand/Logo'

interface AuthLayoutProps {
  children: ReactNode
  showThemeToggle?: boolean
}

export default function AuthLayout({
  children,
  showThemeToggle = true,
}: AuthLayoutProps) {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-900/20" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl dark:bg-blue-900/20" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/20 blur-3xl dark:bg-blue-900/10" />

      {/* Barra superior */}
      <header className="relative z-20 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">

        <Logo />

        <div className="flex items-center gap-2">

          {showThemeToggle && (
            <Button
              variant="secondary"
              size="sm"
              onPress={toggleTheme}
              className="h-10 min-w-10 rounded-full border border-[#dfe7f2] bg-white p-0 dark:border-[#20324a] dark:bg-[#0b1728]"
              aria-label="Alternar tema"
            >
              <Icon
                icon={
                  theme === 'dark'
                    ? 'mdi:weather-sunny'
                    : 'mdi:weather-night'
                }
                className="text-xl text-[#155bb8] dark:text-slate-300"
              />
            </Button>
          )}
        </div>
      </header>

      {/* Conteúdo */}
      <section className="relative z-10 flex min-h-[calc(100vh-88px)] items-center justify-center px-4 pb-10 sm:px-6">

        <div className="w-full max-w-[460px]">
          {children}
        </div>

      </section>
    </main>
  )
}