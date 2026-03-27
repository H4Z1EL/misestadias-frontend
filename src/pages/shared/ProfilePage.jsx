import { useEffect, useState } from 'react'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'

export default function ProfilePage() {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    api.get('/profiles/me')
      .then(r => {
        setProfile(r.data)
        setForm(r.data)
      })
      .catch(() => setError('No se pudo cargar el perfil.'))
      .finally(() => setLoading(false))
  }, [])

  const validate = () => {
    const e = {}
    if (!form.fullName?.trim()) e.fullName = 'El nombre es obligatorio.'
    if (form.phone && !/^\d{7,15}$/.test(form.phone.replace(/\s|-/g, '')))
      e.phone = 'Teléfono inválido.'
    if (form.age && (form.age < 15 || form.age > 80))
      e.age = 'Edad debe estar entre 15 y 80.'
    return e
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSuccess(''); setError('')
    const e2 = validate()
    setErrors(e2)
    if (Object.keys(e2).length > 0) return

    setSaving(true)
    try {
      const r = await api.put('/profiles', form)
      setProfile(r.data)
      setForm(r.data)
      setSuccess('Perfil actualizado correctamente.')
      setEditing(false)
    } catch {
      setError('No se pudo guardar el perfil.')
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setForm(profile)
    setErrors({})
    setEditing(false)
  }

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <Spinner size={40} />
    </div>
  )

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Encabezado */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{
          background: 'var(--utez-blue)', borderRadius: 10,
          padding: '0.75rem 1.5rem', display: 'inline-block',
        }}>
          <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
            Mi Perfil
          </h2>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            style={{
              background: 'var(--utez-blue)', color: '#fff',
              border: 'none', borderRadius: 8,
              padding: '0.6rem 1.25rem', fontWeight: 600,
              fontSize: '0.875rem', cursor: 'pointer',
            }}
          >
            ✏ Editar perfil
          </button>
        )}
      </div>

      {/* Avatar + email */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        marginBottom: '1.5rem',
        background: 'var(--utez-sand)',
        border: '1px solid var(--utez-sand-dark)',
        borderRadius: 14, padding: '1.25rem',
      }}>
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          background: 'var(--utez-blue)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: '1.5rem', flexShrink: 0,
        }}>
          {form.fullName?.charAt(0)?.toUpperCase() || profile?.email?.charAt(0)?.toUpperCase()}
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
            {form.fullName || 'Sin nombre'}
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{profile?.email}</p>
        </div>
      </div>

      {/* Mensajes */}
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

      <form onSubmit={handleSave}>

        {/* Información Personal */}
        <Section title="Información Personal">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Field label="Nombre completo *" error={errors.fullName}>
              <input value={form.fullName || ''} onChange={e => setForm({ ...form, fullName: e.target.value })}
                disabled={!editing} placeholder="Tu nombre completo" style={inp(editing, errors.fullName)} />
            </Field>
            <Field label="Edad" error={errors.age}>
              <input type="number" value={form.age || ''} onChange={e => setForm({ ...form, age: e.target.value })}
                disabled={!editing} placeholder="Ej. 20" style={inp(editing, errors.age)} />
            </Field>
            <Field label="Teléfono" error={errors.phone}>
              <input value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })}
                disabled={!editing} placeholder="Ej. 7771234567" style={inp(editing, errors.phone)} />
            </Field>
          </div>
        </Section>



        {/* Información Escolar */}
        <Section title="Información Escolar">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Field label="Area">
              <input value={form.major || ''} onChange={e => setForm({ ...form, major: e.target.value })}
                disabled={!editing} placeholder="Ej. Desarrollo de Software" style={inp(editing)} />
            </Field>
            <Field label="División">
              <input value={form.division || ''} onChange={e => setForm({ ...form, division: e.target.value })}
                disabled={!editing} placeholder="Ej. DATID" style={inp(editing)} />
            </Field>
            <Field label="Matrícula">
              <input value={form.matricula || ''} onChange={e => setForm({ ...form, matricula: e.target.value })}
                disabled={!editing} placeholder="Ej. 20243DS195" style={inp(editing)} />
            </Field>

          </div>
        </Section>



        {/* Botones de acción */}
        {editing && (
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="submit" disabled={saving} style={{
              flex: 1, background: saving ? '#94a3b8' : 'var(--utez-blue)',
              color: '#fff', border: 'none', borderRadius: 8,
              padding: '0.75rem', fontWeight: 700, fontSize: '0.95rem',
              cursor: saving ? 'not-allowed' : 'pointer',
            }}>
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </button>
            <button type="button" onClick={handleCancel} style={{
              padding: '0.75rem 1.5rem', borderRadius: 8,
              border: '2px solid var(--utez-blue)',
              background: 'transparent', color: 'var(--utez-blue)',
              fontWeight: 600, cursor: 'pointer',
            }}>
              Cancelar
            </button>
          </div>
        )}
      </form>
    </div>
  )
}

// ── Componentes auxiliares ──
function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <p style={{
        fontSize: '0.75rem', fontWeight: 700,
        color: 'var(--utez-blue)', textTransform: 'uppercase',
        letterSpacing: '0.06em', marginBottom: '0.6rem',
        borderBottom: '2px solid var(--utez-blue-light)', paddingBottom: 4,
      }}>
        {title}
      </p>
      <div style={{
        background: 'var(--utez-sand)',
        border: '1px solid var(--utez-sand-dark)',
        borderRadius: 12, padding: '1rem',
      }}>
        {children}
      </div>
    </div>
  )
}

function Field({ label, children, error }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '0.78rem',
        fontWeight: 600, color: 'var(--text-secondary)',
        marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.03em',
      }}>
        {label}
      </label>
      {children}
      {error && <p style={{ color: '#dc2626', fontSize: '0.72rem', marginTop: 3 }}>{error}</p>}
    </div>
  )
}

const inp = (editing, hasError) => ({
  width: '100%',
  background: editing ? '#f5efe6' : '#ede8df',
  border: `1px solid ${hasError ? '#dc2626' : '#d4c5b0'}`,
  borderRadius: 8, padding: '0.6rem 0.75rem',
  fontSize: '0.875rem', color: 'var(--text-primary)',
  outline: 'none',
  cursor: editing ? 'text' : 'default',
})
