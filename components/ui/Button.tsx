'use client'

import {
  Button as HeroButton,
  type ButtonProps,
} from '@heroui/react'

import { cn } from '@/lib/utils'

export function Button({
  className,
  ...props
}: ButtonProps) {
  return (
    <HeroButton
      className={cn(
        'font-medium transition-all duration-200',
        className
      )}
      {...props}
    />
  )
}