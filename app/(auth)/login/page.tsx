'use client'

import LoginForm from '@/components/auth/LoginForm'
import AuthLayout from '../layout'

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  )
}