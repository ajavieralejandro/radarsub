import type { PaymentMethod } from '@/types/domain'

const paymentMethodTypeLabel: Record<PaymentMethod['type'], string> = {
  credit_card: 'Tarjeta de credito',
  debit_card: 'Tarjeta de debito',
  bank_account: 'Cuenta bancaria',
  wallet: 'Billetera virtual',
}

type PaymentMethodBadgeProps = {
  paymentMethod: PaymentMethod
}

export const PaymentMethodBadge = ({ paymentMethod }: PaymentMethodBadgeProps) => {
  return (
    <span className="badge badge-payment">
      {paymentMethodTypeLabel[paymentMethod.type]}
      {paymentMethod.lastFour ? ` **** ${paymentMethod.lastFour}` : ''}
    </span>
  )
}
