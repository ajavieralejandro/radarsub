import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'

import { AppLayout } from '@/components/layout/AppLayout'
import { PublicOnlyRoute, PrivateRoute } from '@/app/router/RouteGuards'
import { AlertsPage } from '@/features/alerts/pages/AlertsPage'
import { CalendarPage } from '@/features/calendar/pages/CalendarPage'
import { ClaimsPage } from '@/features/claims/pages/ClaimsPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { PaymentMethodsPage } from '@/features/paymentMethods/pages/PaymentMethodsPage'
import { SavingsPage } from '@/features/savings/pages/SavingsPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'
import { SubscriptionDetailPage } from '@/features/subscriptions/pages/SubscriptionDetailPage'
import { SubscriptionNewPage } from '@/features/subscriptions/pages/SubscriptionNewPage'
import { SubscriptionsPage } from '@/features/subscriptions/pages/SubscriptionsPage'

const router = createBrowserRouter([
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/subscriptions', element: <SubscriptionsPage /> },
          { path: '/subscriptions/new', element: <SubscriptionNewPage /> },
          { path: '/subscriptions/:id', element: <SubscriptionDetailPage /> },
          { path: '/payment-methods', element: <PaymentMethodsPage /> },
          { path: '/calendar', element: <CalendarPage /> },
          { path: '/alerts', element: <AlertsPage /> },
          { path: '/savings', element: <SavingsPage /> },
          { path: '/claims', element: <ClaimsPage /> },
          { path: '/settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
])

export const AppRouter = () => {
  return <RouterProvider router={router} />
}
