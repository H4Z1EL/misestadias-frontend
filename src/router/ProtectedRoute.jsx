import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ROLE_ROUTES = {
  ADMIN:   '/admin/dashboard',
  ADVISOR: '/advisor/dashboard',
  STUDENT: '/student/dashboard',
}

export function ProtectedRoute() {
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  if (!user && !token) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export function PublicRoute() {
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  if (user && token) {
    const destination = ROLE_ROUTES[user.role] || '/admin/dashboard'
    return <Navigate to={destination} replace />
  }
  return <Outlet />
}
