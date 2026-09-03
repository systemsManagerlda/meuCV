'use client'

import { Card as HeroCard, CardProps } from '@heroui/react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: CardProps) {
  return (
    <HeroCard
      className={cn(
        'bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300',
        className
      )}
      {...props}
    />
  )
}