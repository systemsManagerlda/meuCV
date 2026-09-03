'use client'

import { Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  if (!mounted) {
    return (
      <div
        className="h-10 w-10"
        aria-hidden="true"
      />
    )
  }

  const isDark = theme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <Button
      isIconOnly
      variant="ghost"
      onPress={toggleTheme}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      <Icon
        icon={isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'}
        className="text-xl"
      />
    </Button>
  )
}