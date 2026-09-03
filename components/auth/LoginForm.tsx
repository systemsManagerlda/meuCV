'use client'

import { useState } from 'react'
import { Button, Card, Input, Link } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Logo from '@/components/brand/Logo'

export default function LoginForm() {
  const router = useRouter()
  const { login, isLoading } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!username.trim() || !password) {
      setError('Preencha o usuário e a senha para continuar.')
      return
    }

    try {
      await login(username.trim(), password)
      const user = useAuthStore.getState().user

      if (user?.tipoUsuario === 'administrador') router.push('/admin')
      else if (user?.tipoUsuario === 'gestor') router.push('/gestor')
      else router.push('/cliente')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar na sua conta.')
    }
  }

  return (
    <Card className="w-full max-w-[460px] overflow-hidden rounded-[30px] border border-[#dfe7f2] bg-white shadow-[0_30px_80px_rgba(12,63,131,0.14)] dark:border-[#20324a] dark:bg-[#0b1728]">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#155bb8] via-[#2878dc] to-[#0c3f83]" />

      <Card.Header className="px-7 pb-4 pt-7 sm:px-9 sm:pt-9">
        <div className="flex w-full items-start justify-between gap-4">
          <div>
            <Logo compact />
            <div className="mt-6">
              <Card.Title className="text-2xl font-black tracking-tight text-[#111827] dark:text-white sm:text-3xl">
                Bem-vindo de volta
              </Card.Title>
              <Card.Description className="mt-2 max-w-sm text-sm leading-6 text-[#667085] dark:text-slate-400">
                Entre na sua conta e continue a construir um currículo preparado para a próxima oportunidade.
              </Card.Description>
            </div>
          </div>
          <div className="hidden rounded-2xl bg-[#eaf2ff] p-3 text-[#155bb8] dark:bg-[#10294b] sm:block">
            <Icon icon="mdi:shield-check-outline" className="text-2xl" />
          </div>
        </div>
      </Card.Header>

      <Card.Content className="px-7 pb-8 sm:px-9 sm:pb-9">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Usuário" icon="mdi:account-outline">
            <Input
              id="login-username"
              name="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Seu nome de usuário"
              autoComplete="username"
              className="w-full pl-10"
              autoFocus
            />
          </Field>

          <Field label="Senha" icon="mdi:lock-outline">
            <div className="relative">
              <Input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Digite sua senha"
                autoComplete="current-password"
                className="w-full pl-10 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#667085] transition hover:bg-[#eaf2ff] hover:text-[#155bb8] dark:hover:bg-[#10294b]"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                <Icon icon={showPassword ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} className="text-xl" />
              </button>
            </div>
          </Field>

          {error && (
            <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <Icon icon="mdi:alert-circle-outline" className="mt-0.5 shrink-0 text-lg" />
              <span className="leading-5">{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end">
            <Link href="/recuperar-senha" className="text-sm font-semibold text-[#155bb8] hover:underline">
              Esqueceu a senha?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isPending={isLoading}
            className="h-12 rounded-2xl bg-[#155bb8] font-bold shadow-[0_12px_28px_rgba(21,91,184,0.24)] hover:bg-[#0c3f83]"
          >
            <span>{isLoading ? 'A entrar...' : 'Entrar na minha conta'}</span>
            {!isLoading && <Icon icon="mdi:arrow-right" className="text-xl" />}
          </Button>
        </form>

        <div className="my-7 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#e4e9f1] dark:bg-[#20324a]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#98a2b3]">Novo no MeuCV?</span>
          <div className="h-px flex-1 bg-[#e4e9f1] dark:bg-[#20324a]" />
        </div>

        <Link href="/register" className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#155bb8]/25 bg-[#eaf2ff] text-sm font-bold text-[#155bb8] transition hover:border-[#155bb8]/50 hover:bg-[#dceaff] dark:bg-[#10294b] dark:hover:bg-[#15365f]">
          <Icon icon="mdi:account-plus-outline" className="text-xl" />
          Criar uma conta gratuita
        </Link>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#98a2b3]">
          <Icon icon="mdi:lock-outline" />
          <span>Os seus dados são tratados de acordo com a Política de Privacidade.</span>
        </div>
      </Card.Content>
    </Card>
  )
}

function Field({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-bold text-[#344054] dark:text-slate-200">{label}</label>
      <div className="relative">
        <Icon icon={icon} className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-lg text-[#98a2b3]" />
        {children}
      </div>
    </div>
  )
}
