import { Spinner } from '@heroui/react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

export default function LoadingSpinner({
  size = 'md',
  label,
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4',
        className
      )}
    >
      <Spinner size={size} color="accent" />

      {label && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {label}
        </p>
      )}
    </div>
  )
}