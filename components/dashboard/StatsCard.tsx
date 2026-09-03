import { Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  label: string
  value: number | string
  icon: string
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  className?: string
}

export default function StatsCard({
  label,
  value,
  icon,
  color = 'primary',
  className,
}: StatsCardProps) {
  const colorClasses = {
    primary: {
      bg: 'bg-primary-100 dark:bg-primary-900/30',
      text: 'text-primary-600',
    },
    secondary: {
      bg: 'bg-secondary-100 dark:bg-secondary-900/30',
      text: 'text-secondary-600',
    },
    success: {
      bg: 'bg-success-100 dark:bg-success-900/30',
      text: 'text-success-600',
    },
    warning: {
      bg: 'bg-warning-100 dark:bg-warning-900/30',
      text: 'text-warning-600',
    },
    danger: {
      bg: 'bg-danger-100 dark:bg-danger-900/30',
      text: 'text-danger-600',
    },
  }

  const selectedColor = colorClasses[color]

  return (
    <Card
      className={cn(
        'bg-white/80 dark:bg-gray-800/80',
        'backdrop-blur-sm',
        'border border-gray-200/50 dark:border-gray-700/50',
        className
      )}
    >
      <div className="flex flex-row items-center gap-4 p-4">
        <div
          className={cn(
            'p-3 rounded-xl',
            selectedColor.bg
          )}
        >
          <Icon
            icon={icon}
            className={cn(
              'text-2xl',
              selectedColor.text
            )}
          />
        </div>

        <div>
          <p className="text-2xl font-bold">
            {value}
          </p>

          <p className="text-sm text-gray-500">
            {label}
          </p>
        </div>
      </div>
    </Card>
  )
}