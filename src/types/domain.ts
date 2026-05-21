export type Currency = 'ARS' | 'USD'

export type BillingFrequency = 'monthly' | 'yearly' | 'weekly'

export type SubscriptionStatus = 'active' | 'paused' | 'cancelled'

export type Subscription = {
  id: string
  name: string
  provider: string
  amount: number
  currency: Currency
  frequency: BillingFrequency
  nextBillingDate: string
  category: string
  paymentMethodId: string
  status: SubscriptionStatus
  isEssential: boolean
  notes?: string
}

export type PaymentMethod = {
  id: string
  type: 'credit_card' | 'debit_card' | 'bank_account' | 'wallet'
  name: string
  lastFour?: string
  bankName?: string
}

export type Alert = {
  id: string
  type: 'increase' | 'upcoming_payment' | 'duplicate' | 'unknown_charge'
  title: string
  description: string
  severity: 'low' | 'medium' | 'high'
  createdAt: string
}

export type Recommendation = {
  id: string
  message: string
  kind: 'increase' | 'duplicate' | 'saving'
}
