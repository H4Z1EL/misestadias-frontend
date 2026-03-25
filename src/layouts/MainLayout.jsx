import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = {
  ADMIN: [
    { to: '/admin/dashboard', label: 'Inicio' },
    { to: '/admin/users',     label: 'Usuarios' },
  ],
  ADVISOR: [
    { to: '/advisor/dashboard', label: 'Inicio' },
    { to: '/advisor/students',  label: 'Mis Alumnos' },
    { to: '/advisor/assign',    label: 'Asignar' },
  ],
  STUDENT: [
    { to: '/student/dashboard',  label: 'Inicio' },
    { to: '/student/activities', label: 'Mis Actividades' },
  ],
}

export default function MainLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const items = NAV_ITEMS[user?.role] || []

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        background: '#fff',
        borderBottom: '1px solid var(--border)',
        padding: '0 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 56,
        flexWrap: 'wrap',
      }}>
        {items.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              padding: '6px 16px',
              borderRadius: 8,
              fontSize: '0.875rem',
              fontWeight: 500,
              textDecoration: 'none',
              border: isActive ? '2px solid var(--utez-blue)' : '2px solid transparent',
              background: isActive ? '#fff' : 'var(--utez-blue)',
              color: isActive ? 'var(--utez-blue)' : '#fff',
              transition: 'all 0.15s',
            })}
          >
            {label}
          </NavLink>
        ))}

        <div style={{ flex: 1 }} />

        <button onClick={() => navigate('/profile')} style={navBtn}>
          Perfil
        </button>
        <button onClick={logout} style={{ ...navBtn, background: '#ef4444' }}>
          Cerrar sesión
        </button>
      </nav>

      {/* ── HERO BANNER ── */}
      <div style={{
        position: 'relative', height: 120,
        background: '#b0bec5',
        // backgroundImage: "url('/src/assets/hero-dashboard.jpg')",
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', padding: '0 2rem',
      }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.8rem', color: 'var(--utez-blue)' }}>
          Mis estadías
        </h2>
        <span style={{ position: 'absolute', bottom: 6, right: 12, fontSize: 11, color: 'rgba(0,0,0,0.25)', fontStyle: 'italic' }}>
          hero-dashboard.jpg
        </span>
      </div>

      {/* ── SALUDO ── */}
      <div style={{ textAlign: 'center', padding: '1rem 0 0.5rem', background: '#fff' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--utez-blue)' }}>
          ¡HOLA {user?.email?.split('@')[0].toUpperCase()}!
        </h1>
      </div>

      {/* ── CONTENIDO DE LA PÁGINA ── */}
      <main style={{ flex: 1, padding: '1.5rem 2rem', background: '#fff' }}>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer style={{
        background: 'var(--utez-blue)', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
          UTEZ — Sistema de Gestión de Estadías
        </span>
      </footer>
    </div>
  )
}

const navBtn = {
  padding: '6px 16px', borderRadius: 8,
  fontSize: '0.875rem', fontWeight: 500,
  border: 'none', background: 'var(--utez-blue)',
  color: '#fff', cursor: 'pointer',
}
