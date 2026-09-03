'use client'

import { ReactNode} from 'react'
import { Link, Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useTheme } from 'next-themes'

interface AuthLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
  showThemeToggle?: boolean
}

export default function AuthLayout({ 
  children, 
  title, 
  subtitle,
  showThemeToggle = true 
}: AuthLayoutProps) {
  const { theme, setTheme } = useTheme()
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      
      {/* Elementos decorativos de fundo */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200/20 rounded-full blur-3xl dark:bg-primary-900/20" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-200/20 rounded-full blur-3xl dark:bg-secondary-900/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-primary-100/5 rounded-full blur-3xl" />

      {/* ============================================
          TOP BAR - Logo + Theme Toggle
          ============================================ */}
      <div className="relative z-10 flex justify-between items-center p-4 md:p-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary-500 rounded-xl shadow-lg shadow-primary-200 dark:shadow-primary-900/30 transition-transform group-hover:scale-105">
            <Icon icon="mdi:file-document-edit-outline" className="text-xl text-white" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
            MeuCV
          </span>
        </Link>

        {/* Theme Toggle + Voltar */}
        <div className="flex items-center gap-2">
          {showThemeToggle && (
  <Button
    variant="primary"
    size="sm"
    onPress={toggleTheme}
    className="rounded-full min-w-9 w-9 h-9 p-0"
    aria-label="Alternar tema"
  >
    <Icon
      icon={
        theme === 'dark'
          ? 'mdi:weather-sunny'
          : 'mdi:weather-night'
      }
      className="text-xl text-gray-600 dark:text-gray-300"
    />
  </Button>
)}
          
          <Link href="/">
  <Button
    variant="primary"
    size="sm"
    className="text-gray-600 dark:text-gray-300"
  >
    Voltar
  </Button>
</Link>
        </div>
      </div>

      {/* ============================================
          CONTEÚDO PRINCIPAL
          ============================================ */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        
        <div className="w-full max-w-md">
          
          {/* Título e Subtítulo (opcionais) */}
          {(title || subtitle) && (
            <div className="text-center mb-6">
              {title && (
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {/* Children (formulário) */}
          {children}

          {/* Rodapé do layout */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Ao continuar, você concorda com nossos{' '}
              <Link href="/termos" className="text-xs text-primary-500 hover:underline">
                Termos de Uso
              </Link>
              {' '}e{' '}
              <Link href="/privacidade" className="text-xs text-primary-500 hover:underline">
                Política de Privacidade
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}