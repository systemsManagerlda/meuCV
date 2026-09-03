'use client'

import { useRouter, usePathname } from 'next/navigation'
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Link,
  Chip,
} from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

export default function GestorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()

  const { user, logout } = useAuthStore()

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    try {
      await logout()
      router.push('/')
      toast.success('Logout realizado com sucesso')
    } catch (error) {
      console.error(error)
      toast.error('Erro ao realizar logout')
    }
  }

  // ==========================================
  // ITENS DE NAVEGAÇÃO
  // ==========================================

  const navItems = [
    {
      label: 'Dashboard',
      href: '/gestor',
      icon: 'mdi:view-dashboard-outline',
    },
    {
      label: 'Usuários',
      href: '/gestor/usuarios',
      icon: 'mdi:account-group',
    },
    {
      label: 'Modelos',
      href: '/gestor/modelos',
      icon: 'mdi:palette',
    },
    {
      label: 'Atendimento',
      href: '/gestor/atendimento',
      icon: 'mdi:chat',
    },
    {
      label: 'Relatórios',
      href: '/gestor/relatorios',
      icon: 'mdi:file-chart',
    },
  ]

  // ==========================================
  // VERIFICAR ITEM ATIVO
  // ==========================================

  const isActive = (href: string) => {
    if (href === '/gestor') {
      return pathname === '/gestor'
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    )
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

      {/* ======================================
          HEADER
          ====================================== */}

      <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 shadow-sm backdrop-blur-lg dark:border-gray-700/70 dark:bg-gray-800/80">

        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4">

          {/* ==================================
              LOGO
              ================================== */}

          <Link
            href="/gestor"
            className="flex items-center gap-2 no-underline"
          >

            <div className="rounded-xl bg-secondary-500 p-2 shadow-lg shadow-secondary-200">
              <Icon
                icon="mdi:clipboard-account"
                className="text-xl text-white"
              />
            </div>

            <p className="hidden bg-gradient-to-r from-secondary-600 to-primary-500 bg-clip-text text-xl font-bold text-transparent sm:block">
              Gestão MeuCV
            </p>

          </Link>

          {/* ==================================
              NAVEGAÇÃO DESKTOP
              ================================== */}

          <nav className="hidden items-center gap-1 md:flex">

            {navItems.map((item) => {

              const active = isActive(item.href)

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() =>
                    router.push(item.href)
                  }
                  className={`
                    flex items-center gap-2 rounded-lg px-3 py-2
                    text-sm font-medium
                    transition-colors
                    ${
                      active
                        ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/40 dark:text-secondary-300'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                    }
                  `}
                >

                  <Icon
                    icon={item.icon}
                    className="text-lg"
                  />

                  <span>
                    {item.label}
                  </span>

                </button>
              )
            })}

          </nav>

          {/* ==================================
              ÁREA DO USUÁRIO
              ================================== */}

          <div className="flex items-center gap-3">

            {/* Badge Gestor */}

            <Chip
              color="accent"
              size="sm"
            >
              Gestor
            </Chip>

            {/* Menu do usuário */}

            <Dropdown>

              <DropdownTrigger>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-500 text-sm font-semibold text-white outline-none transition-opacity hover:opacity-80"
                  aria-label="Abrir menu do usuário"
                >
                  {user?.nomeCompleto
                    ? user.nomeCompleto
                        .split(' ')
                        .slice(0, 2)
                        .map((nome) => nome.charAt(0).toUpperCase())
                        .join('')
                    : 'G'}
                </button>
              </DropdownTrigger>

              <DropdownMenu
                aria-label="Ações do perfil"
              >

                {/* Informações do usuário */}

                <DropdownItem
                  key="profile"
                  textValue="Perfil"
                  className="h-auto cursor-default"
                >

                  <div className="py-1">

                    <p className="font-semibold">
                      {user?.nomeCompleto ||
                        'Gestor'}
                    </p>

                    <p className="text-sm text-gray-500">
                      {user?.email || ''}
                    </p>

                  </div>

                </DropdownItem>

                {/* Configurações */}

                <DropdownItem
                  key="settings"
                  textValue="Configurações"
                  onClick={() =>
                    router.push(
                      '/gestor/configuracoes'
                    )
                  }
                >

                  <div className="flex items-center gap-2">

                    <Icon
                      icon="mdi:account-settings-outline"
                      className="text-lg"
                    />

                    <span>
                      Configurações
                    </span>

                  </div>

                </DropdownItem>

                {/* Logout */}

                <DropdownItem
                  key="logout"
                  textValue="Sair"
                  className="text-danger"
                  onClick={handleLogout}
                >

                  <div className="flex items-center gap-2">

                    <Icon
                      icon="mdi:logout"
                      className="text-lg"
                    />

                    <span>
                      Sair
                    </span>

                  </div>

                </DropdownItem>

              </DropdownMenu>

            </Dropdown>

          </div>

        </div>

        {/* ====================================
            NAVEGAÇÃO MOBILE
            ==================================== */}

        <div className="border-t border-gray-200/70 dark:border-gray-700/70 md:hidden">

          <nav className="flex gap-1 overflow-x-auto px-4 py-2">

            {navItems.map((item) => {

              const active = isActive(item.href)

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() =>
                    router.push(item.href)
                  }
                  className={`
                    flex shrink-0 items-center gap-1.5
                    rounded-lg px-3 py-2
                    text-xs font-medium
                    transition-colors
                    ${
                      active
                        ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/40 dark:text-secondary-300'
                        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                    }
                  `}
                >

                  <Icon
                    icon={item.icon}
                    className="text-base"
                  />

                  {item.label}

                </button>
              )
            })}

          </nav>

        </div>

      </header>

      {/* ======================================
          CONTEÚDO
          ====================================== */}

      <main className="mx-auto max-w-7xl">
        {children}
      </main>

    </div>
  )
}