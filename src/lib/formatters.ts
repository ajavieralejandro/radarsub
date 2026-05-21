import type { Currency } from '@/types/domain'

export const formatCurrency = (amount: number, currency: Currency): string => {
  const locale = currency === 'ARS' ? 'es-AR' : 'en-US'

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'ARS' ? 0 : 2,
  }).format(amount)
}

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}
