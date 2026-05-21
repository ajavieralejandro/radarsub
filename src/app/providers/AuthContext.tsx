import {
  type PropsWithChildren,
  useMemo,
  useState,
} from 'react'

import { AuthContext } from '@/app/providers/AuthContextInstance'

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [userName, setUserName] = useState('Javier')

  const login = (email: string, password: string) => {
    if (email.trim() && password.trim()) {
      setIsAuthenticated(true)
      setUserName('Usuario RadarSub')
    }
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  const value = useMemo(
    () => ({ isAuthenticated, userName, login, logout }),
    [isAuthenticated, userName],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
