import type { PropsWithChildren } from 'react'

import { AuthProvider } from '@/app/providers/AuthContext'

export const AppProviders = ({ children }: PropsWithChildren) => {
  return <AuthProvider>{children}</AuthProvider>
}
