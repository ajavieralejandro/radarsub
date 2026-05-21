import type { PaymentMethod } from '@/types/domain'

export const paymentMethodsMock: PaymentMethod[] = [
  {
    id: 'pm-visa-galicia',
    type: 'credit_card',
    name: 'Visa Galicia',
    lastFour: '4452',
    bankName: 'Banco Galicia',
  },
  {
    id: 'pm-master-santander',
    type: 'credit_card',
    name: 'Mastercard Santander',
    lastFour: '1288',
    bankName: 'Banco Santander',
  },
  {
    id: 'pm-debin-bbva',
    type: 'bank_account',
    name: 'Caja de ahorro BBVA',
    bankName: 'Banco BBVA',
  },
  {
    id: 'pm-wallet-mp',
    type: 'wallet',
    name: 'Mercado Pago',
  },
]
