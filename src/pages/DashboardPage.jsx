import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--surface-2)' }}>
      <div className="text-center">
        <h1 className="font-serif" style={{ fontSize: '2rem', color: 'var(--utez-blue-dark)', marginBottom: '0.5rem' }}>
          ¡Bienvenido, {user?.email}!
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Rol: <strong>{user?.role}</strong>
        </p>
        <button
          onClick={logout}
          style={{
            background: 'var(--utez-blue)',
            color: '#fff',
            border: 'none',
            borderRadius: '0.75rem',
            padding: '0.75rem 2rem',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
