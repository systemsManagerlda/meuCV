'use client'

import RegisterForm from '@/components/auth/RegisterForm'
import AuthLayout from '../layout'

export default function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  )
}