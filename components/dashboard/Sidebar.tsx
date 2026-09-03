'use client'

import { Link, Button, Avatar } from '@heroui/react'
import { Icon } from '@iconify/react'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { cn } from '@/lib/utils'

interface SidebarProps {
  className?: string
}

export default function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuthStore()

  const navItems = [
    {
      label: 'Dashboard',
      href: '/cliente',
      icon: 'mdi:view-dashboard-outline',
    },
    {
      label: 'Criar CV',
      href: '/cliente/criar-cv',
      icon: 'mdi:plus-circle-outline',
    },
    {
      label: 'Meus CVs',
      href: '/cliente/meus-cvs',
      icon: 'mdi:file-document-outline',
    },
    {
      label: 'Planos',
      href: '/cliente/planos',
      icon: 'mdi:credit-card-outline',
    },
    {
      label: 'Configurações',
      href: '/cliente/configuracoes',
      icon: 'mdi:cog-outline',
    },
  ]

  const downloadsRestantes = user?.downloadsRestantes ?? 0

  return (
    <aside
      className={cn(
        'w-64 min-h-screen',
        'bg-white/80 dark:bg-gray-800/80',
        'backdrop-blur-sm',
        'border-r border-gray-200/50 dark:border-gray-700/50',
        'p-4 flex flex-col',
        className
      )}
    >
      {/* Perfil do utilizador */}
      <div className="flex items-center gap-3 mb-6">
        <Avatar
          size="md"
          className="flex-shrink-0"
        />

        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate">
            {user?.nomeCompleto || 'Utilizador'}
          </p>

          <p className="text-sm text-gray-500 truncate">
            {user?.email || ''}
          </p>
        </div>
      </div>

      {/* Separador */}
      <div className="w-full h-px bg-gray-200 dark:bg-gray-700 mb-4" />

      {/* Navegação */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3',
                'px-3 py-2 rounded-lg',
                'transition-all duration-200',
                isActive
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300'
              )}
            >
              <Icon
                icon={item.icon}
                className="text-xl"
              />

              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Separador */}
      <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-4" />

      {/* Plano */}
      <div className="space-y-3">
        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
          <p className="text-sm font-semibold text-primary-600">
            Plano {user?.plano || 'Gratuito'}
          </p>

          <p className="text-xs text-gray-500">
            {downloadsRestantes > 0
              ? `${downloadsRestantes} downloads restantes`
              : 'Downloads esgotados'}
          </p>

          <Button
            size="sm"
            variant="primary"
            className="mt-2 w-full"
          >
            Fazer Upgrade
          </Button>
        </div>
      </div>
    </aside>
  )
}