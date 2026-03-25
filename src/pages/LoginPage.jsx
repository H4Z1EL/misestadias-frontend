import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, loading, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(email, password)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>

      {/* ── HERO ── */}
      <div style={{
        position: 'relative',
        height: '48vh', minHeight: 220,
        background: '#b0bec5',
        // Para agregar tu imagen: descomenta la línea de abajo
        // backgroundImage: "url('/src/assets/hero-login.jpg')",
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(2.5rem, 7vw, 4rem)',
            color: '#1a6b9a',
            borderBottom: '2px solid #1a6b9a',
            paddingBottom: 4,
            display: 'inline-block',
          }}>
            Mis estadias
          </h1>
          <p style={{ color: '#1a6b9a', marginTop: 8, fontSize: '1rem', letterSpacing: '0.05em' }}>
            Organiza, asigna y supervisa cada estadía con precisión.
          </p>
        </div>
        <span style={{ position: 'absolute', bottom: 8, right: 12, fontSize: 11, color: 'rgba(0,0,0,0.25)', fontStyle: 'italic' }}>
          hero-login.jpg
        </span>
      </div>

      {/* ── SECCIÓN AZUL CON FORMULARIO ── */}
      <div style={{
        flex: 1, background: '#1a6b9a',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '2.5rem 1rem',
      }}>
        {/* Tarjeta */}
        <div style={{
          background: '#b8cdd8', borderRadius: 16,
          padding: '2rem 2.5rem', width: '100%', maxWidth: 480,
          boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
        }}>
          <h2 style={{
            textAlign: 'center', fontWeight: 700,
            fontSize: '1.3rem', letterSpacing: '0.08em',
            marginBottom: '0.5rem', color: '#0f172a',
          }}>
            INICIAR SESIÓN
          </h2>
          <p style={{ textAlign: 'center', color: '#475569', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Ingresa tus credenciales para continuar
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Email */}
            <div>
              <label style={lbl}>Correo electrónico</label>
              <input
                type="email"
                placeholder="usuario@correo.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={inp}
              />
            </div>

            {/* Contraseña */}
            <div>
              <label style={lbl}>Contraseña</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ ...inp, paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: 10, top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none', border: 'none',
                    cursor: 'pointer', fontSize: '1rem',
                    color: '#64748b',
                  }}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: '#fee2e2', border: '1px solid #fca5a5',
                borderRadius: 8, padding: '0.6rem 1rem',
                color: '#991b1b', fontSize: '0.85rem', textAlign: 'center',
              }}>
                ⚠ {error}
              </div>
            )}

          </form>
        </div>

        {/* Botón fuera de la tarjeta */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            marginTop: '1.5rem',
            background: loading ? '#94a3b8' : '#fff',
            color: '#1a6b9a', border: 'none', borderRadius: 8,
            padding: '0.75rem 4rem',
            fontWeight: 700, fontSize: '1rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
            transition: 'transform 0.15s',
          }}
          onMouseEnter={e => { if (!loading) e.target.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.target.style.transform = 'translateY(0)' }}
        >
          {loading ? 'Verificando...' : 'Ingresar'}
        </button>

        {/* Link recuperar contraseña */}
        <Link
          to="/recover"
          style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.75)', fontSize: '0.875rem', textDecoration: 'none' }}
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>
    </div>
  )
}

const lbl = {
  display: 'block', fontSize: '0.8rem',
  fontWeight: 600, color: '#334155',
  marginBottom: 5, letterSpacing: '0.03em',
}
const inp = {
  width: '100%',
  background: '#f5efe6',
  border: '1px solid #d4c5b0',
  borderRadius: 8,
  padding: '0.65rem 0.85rem',
  fontSize: '0.9rem',
  color: '#0f172a',
  outline: 'none',
  transition: 'border-color 0.2s',
}
