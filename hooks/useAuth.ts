import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, register, logout } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Redirecionar para login se não estiver autenticado
      // router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  }
}

export function useRequireAuth(redirectTo: string = '/login') {
  const { isAuthenticated, isLoading } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, isLoading, router, redirectTo])

  return { isAuthenticated, isLoading }
}

export function useRequireRole(roles: string | string[], redirectTo: string = '/') {
  const { user, isAuthenticated, isLoading } = useAuthStore()
  const router = useRouter()


  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push('/login')
      } else if (user && (Array.isArray(roles) ? roles : [roles]).includes(user.tipoUsuario) === false) {
        router.push(redirectTo)
      }
    }
  }, [isAuthenticated, isLoading, user, router, redirectTo, roles])

  return { user, isAuthenticated, isLoading }
}