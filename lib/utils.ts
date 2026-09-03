import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('pt-MZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function formatCurrency(value: number, currency: string = 'MZN'): string {
  return new Intl.NumberFormat('pt-MZ', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
  }).format(value)
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'ativo': 'success',
    'inativo': 'danger',
    'pendente': 'warning',
    'expirado': 'danger',
    'confirmado': 'success',
    'cancelado': 'danger',
    'rascunho': 'default',
    'completo': 'success',
    'revisao': 'warning',
    'publicado': 'primary',
    'arquivado': 'danger',
  }
  return colors[status] || 'default'
}

export function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    'ativo': 'Ativo',
    'inativo': 'Inativo',
    'pendente': 'Pendente',
    'expirado': 'Expirado',
    'confirmado': 'Confirmado',
    'cancelado': 'Cancelado',
    'rascunho': 'Rascunho',
    'completo': 'Completo',
    'revisao': 'Em Revisão',
    'publicado': 'Publicado',
    'arquivado': 'Arquivado',
  }
  return texts[status] || status
}

export function getPlanName(plan: string): string {
  const names: Record<string, string> = {
    'basico': 'Básico',
    'profissional': 'Profissional',
    'premium': 'Premium',
    'empresarial': 'Empresarial',
    'teste': 'Teste',
  }
  return names[plan] || plan
}

export function getPlanPrice(plan: string): number {
  const prices: Record<string, number> = {
    'basico': 50,
    'profissional': 90,
    'premium': 100,
    'empresarial': 0,
    'teste': 0,
  }
  return prices[plan] || 0
}