'use client'

import { ReactNode, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import ClienteNavbar from '@/components/layout/ClienteNavbar'

export default function ClienteLayout({ children }: { children: ReactNode }) {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuthStore()
  useEffect(() => { if (!isLoading && !isAuthenticated) router.replace('/login') }, [isAuthenticated, isLoading, router])
  if (isLoading) return <div className="grid min-h-screen place-items-center bg-[var(--background)]"><div className="text-center"><div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dbe7f7] border-t-[#155bb8]" /><p className="mt-4 text-sm font-semibold text-[#667085]">A preparar o seu espaço...</p></div></div>
  if (!isAuthenticated) return null
  return <div className="min-h-screen bg-[var(--background)]"><ClienteNavbar /><main className="mx-auto max-w-[1500px] px-4 py-7 lg:px-7 lg:py-9">{children}</main></div>
}
