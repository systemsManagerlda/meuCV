'use client'

import { Input as HeroInput, InputProps } from '@heroui/react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: InputProps) {
  return (
    <HeroInput
      className={cn(
        'transition-all duration-200',
        className
      )}
      {...props}
    />
  )
}