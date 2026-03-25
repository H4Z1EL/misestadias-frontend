import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../api/authService'

const AuthContext = createContext(null)

// Mapa de redirección por rol — un solo lugar para cambiarlo
const ROLE_ROUTES = {
  ADMIN:   '/admin/dashboard',
  ADVISOR: '/advisor/dashboard',
  STUDENT: '/student/dashboard',
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()

  // Recuperar sesión previa del localStorage al cargar la app
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // ── LOGIN ──
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await authService.login(email, password)
      // data = { token, role, userId, email }

      // Guardar en localStorage
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify({
        userId: data.userId,
        email:  data.email,
        role:   data.role,
      }))

      setUser({ userId: data.userId, email: data.email, role: data.role })

      // Redirigir según el rol que devolvió el servidor
      const destination = ROLE_ROUTES[data.role] || '/dashboard'
      navigate(destination, { replace: true })

    } catch (err) {
      const msg = err.response?.data?.message
        || err.response?.data
        || 'Credenciales incorrectas. Verifica tu email y contraseña.'
      setError(typeof msg === 'string' ? msg : 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }, [navigate])

  // ── LOGOUT ──
  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login', { replace: true })
  }, [navigate])

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin:   user?.role === 'ADMIN',
    isAdvisor: user?.role === 'ADVISOR',
    isStudent: user?.role === 'STUDENT',
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return context
}
