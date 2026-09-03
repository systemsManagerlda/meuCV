'use client'

import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import StepWizard from '@/components/curriculum/StepWizard'

export default function StepPage() {
  const params = useParams()
  const router = useRouter()
  const step = params.step ? parseInt(params.step as string) : 1

  useEffect(() => {
    if (step < 1 || step > 9) {
      router.push('/cliente/criar-cv')
    }
  }, [step, router])

  return <StepWizard initialStep={step} />
}