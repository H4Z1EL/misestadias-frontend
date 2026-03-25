import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../api/authService'

// Flujo 3 pasos: solicitar → verificar OTP → resetear contraseña
export default function RecoverPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleStep1 = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await authService.recoverPassword(email)
      setSuccess('Si el email existe, recibirás un código. Revisa la consola del servidor.')
      setStep(2)
    } catch {
      setError('Error al enviar el código.')
    } finally { setLoading(false) }
  }

  const handleStep2 = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await authService.verifyCode(email, code)
      setSuccess('Código verificado. Ingresa tu nueva contraseña.')
      setStep(3)
    } catch (err) {
      setError(err.response?.data?.detail || 'Código incorrecto o expirado.')
    } finally { setLoading(false) }
  }

  const handleStep3 = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await authService.resetPassword(email, code, newPassword)
      setSuccess('¡Contraseña actualizada! Redirigiendo...')
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al actualizar la contraseña.')
    } finally { setLoading(false) }
  }

  const stepLabels = ['Solicitar código', 'Verificar OTP', 'Nueva contraseña']

  return (
    <div style={{ minHeight: '100vh', background: 'var(--utez-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>

        {/* Indicador de pasos */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {stepLabels.map((label, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: step > i + 1 ? '#16a34a' : step === i + 1 ? '#fff' : 'rgba(255,255,255,0.3)',
                color: step === i + 1 ? 'var(--utez-blue)' : '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 700,
              }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: '0.75rem', color: step === i + 1 ? '#fff' : 'rgba(255,255,255,0.5)' }}>
                {label}
              </span>
              {i < 2 && <span style={{ color: 'rgba(255,255,255,0.3)', margin: '0 4px' }}>→</span>}
            </div>
          ))}
        </div>

        {/* Tarjeta */}
        <div style={{
          background: 'var(--utez-blue-form)',
          borderRadius: 16, padding: '2rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        }}>
          <h2 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
            Recuperar contraseña
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {step === 1 && 'Ingresa tu correo para recibir el código.'}
            {step === 2 && `Ingresa el código de 4 dígitos enviado a ${email}`}
            {step === 3 && 'Elige una nueva contraseña segura.'}
          </p>

          {success && (
            <div style={{ background: '#dcfce7', border: '1px solid #16a34a', borderRadius: 8, padding: '0.6rem 1rem', color: '#166534', fontSize: '0.85rem', marginBottom: '1rem' }}>
              ✓ {success}
            </div>
          )}
          {error && (
            <div style={{ background: '#fee2e2', border: '1px solid #dc2626', borderRadius: 8, padding: '0.6rem 1rem', color: '#991b1b', fontSize: '0.85rem', marginBottom: '1rem' }}>
              ⚠ {error}
            </div>
          )}

          {/* Paso 1 */}
          {step === 1 && (
            <form onSubmit={handleStep1}>
              <label style={lbl}>Correo electrónico</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="usuario@correo.com" required style={inp} />
              <button type="submit" disabled={loading} style={btn}>
                {loading ? 'Enviando...' : 'Enviar código →'}
              </button>
            </form>
          )}

          {/* Paso 2 */}
          {step === 2 && (
            <form onSubmit={handleStep2}>
              <label style={lbl}>Código OTP (4 dígitos)</label>
              <input
                type="text" value={code} onChange={e => setCode(e.target.value)}
                placeholder="1234" maxLength={4} required
                style={{ ...inp, fontSize: '2rem', textAlign: 'center', letterSpacing: '0.5rem' }}
              />
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                💡 El código aparece en la consola de IntelliJ durante desarrollo.
              </p>
              <button type="submit" disabled={loading} style={btn}>
                {loading ? 'Verificando...' : 'Verificar código →'}
              </button>
            </form>
          )}

          {/* Paso 3 */}
          {step === 3 && (
            <form onSubmit={handleStep3}>
              <label style={lbl}>Nueva contraseña</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)}
                placeholder="Mínimo 4 caracteres" required minLength={4} style={inp} />
              <button type="submit" disabled={loading} style={btn}>
                {loading ? 'Guardando...' : 'Guardar contraseña ✓'}
              </button>
            </form>
          )}

          <button onClick={() => navigate('/login')}
            style={{ width: '100%', marginTop: '0.75rem', background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
            ← Volver al login
          </button>
        </div>
      </div>
    </div>
  )
}

const lbl = { display: 'block', fontSize: '0.8rem', fontWeight: 500, marginBottom: 4, color: 'var(--text-secondary)' }
const inp = {
  width: '100%', background: 'var(--utez-sand)', border: '1px solid var(--utez-sand-dark)',
  borderRadius: 8, padding: '0.65rem 0.85rem', fontSize: '0.9rem',
  outline: 'none', marginBottom: '1rem', color: 'var(--text-primary)',
}
const btn = {
  width: '100%', background: 'var(--utez-blue)', color: '#fff',
  border: 'none', borderRadius: 8, padding: '0.75rem',
  fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer',
}
