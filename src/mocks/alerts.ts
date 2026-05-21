import type { Alert } from '@/types/domain'

export const alertsMock: Alert[] = [
  {
    id: 'alt-1',
    type: 'increase',
    title: 'Aumento detectado en Netflix',
    description: 'Tu plan aumento un 12% respecto al mes anterior.',
    severity: 'high',
    createdAt: '2026-05-19',
  },
  {
    id: 'alt-2',
    type: 'duplicate',
    title: 'Posible servicio duplicado',
    description: 'Tenes dos apps de streaming de musica con uso similar.',
    severity: 'medium',
    createdAt: '2026-05-18',
  },
  {
    id: 'alt-3',
    type: 'upcoming_payment',
    title: 'Cobro proximo en 48 horas',
    description: 'Spotify Familiar se debita el 23 de mayo.',
    severity: 'low',
    createdAt: '2026-05-20',
  },
]
