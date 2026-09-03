/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { curriculumApi, type CreateUserPayload } from '@/lib/curriculumApi'

interface User {
  userId: string
  matricula: string
  nomeCompleto: string
  tipoUsuario: string
  email: string
  genero: string
  plano: string
  downloadsRestantes: number
  creditosIA: number
  pontos: number
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (data: CreateUserPayload) => Promise<void>
  logout: () => Promise<void>
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (username: string, password: string) => {
        set({ isLoading: true })
        try {
          const response = await curriculumApi.validateUser({ username, password })
          const { data } = response.data

          const user: User = {
            userId: data.usuario.userId,
            matricula: data.usuario.matricula,
            nomeCompleto: data.usuario.nomeCompleto,
            tipoUsuario: data.usuario.tipoUsuario,
            email: data.usuario.email,
            genero: data.usuario.genero,
            plano: data.plano.tipo,
            downloadsRestantes: data.plano.downloadsRestantes,
            creditosIA: 0,
            pontos: data.gamificacao.pontos || 0,
          }
          
          set({ user, isAuthenticated: true, isLoading: false })
        } catch (error: any) {
          set({ isLoading: false })
          throw new Error(error.response?.data?.returnMsg || 'Erro ao fazer login')
        }
      },

      register: async (data: CreateUserPayload) => {
        set({ isLoading: true })
        try {
          await curriculumApi.createUser(data)
          
          // Auto login after registration
          await get().login(data.usuario.username, data.usuario.password)
        } catch (error: any) {
          set({ isLoading: false })
          throw new Error(error.response?.data?.returnMsg || 'Erro ao criar conta')
        }
      },

      logout: async () => {
        set({ user: null, isAuthenticated: false })
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)