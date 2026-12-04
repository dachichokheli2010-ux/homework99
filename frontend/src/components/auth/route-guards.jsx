import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/auth-context'

function FullPageSpinner() {
  return (
    <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
      Loading…
    </div>
  )
}

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading) return <FullPageSpinner />
  return user ? <Outlet /> : <Navigate to="/sign-in" replace />
}

export function GuestRoute() {
  const { user, loading } = useAuth()
  if (loading) return <FullPageSpinner />
  return user ? <Navigate to="/" replace /> : <Outlet />
}
