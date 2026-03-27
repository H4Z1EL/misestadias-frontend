import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'

export default function AssignActivityPage() {
  const navigate = useNavigate()

  const [students, setStudents] = useState([])
  const [loadingStudents, setLoadingStudents] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)

  const [form, setForm] = useState({ title: '', description: '', dueDate: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    api.get('/users/students')
      .then(r => setStudents(r.data))
      .catch(() => {})
      .finally(() => setLoadingStudents(false))
  }, [])

  const filtered = students.filter(s =>
    s.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase())
  )

  // Validaciones del formulario
  const validate = () => {
    const e = {}
    if (!selectedStudent) e.student = 'Selecciona un alumno.'
    if (!form.title.trim()) e.title = 'El título es obligatorio.'
    else if (form.title.length < 3) e.title = 'El título debe tener al menos 3 caracteres.'
    if (!form.description.trim()) e.description = 'La descripción es obligatoria.'
    if (!form.dueDate) e.dueDate = 'La fecha de entrega es obligatoria.'
    else if (new Date(form.dueDate) < new Date()) e.dueDate = 'La fecha debe ser futura.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess('')
    setErrorMsg('')
    const e2 = validate()
    setErrors(e2)
    if (Object.keys(e2).length > 0) return

    setSubmitting(true)
    try {
      await api.post('/activities', {
        studentId: selectedStudent.userId,
        title: form.title,
        description: form.description,
        dueDate: form.dueDate,
      })
      setSuccess(`Actividad asignada exitosamente a ${selectedStudent.fullName || selectedStudent.email}.`)
      setForm({ title: '', description: '', dueDate: '' })
      setSelectedStudent(null)
      setSearch('')
      setErrors({})
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error al asignar la actividad.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      {/* Encabezado */}
      <div style={{
        background: 'var(--utez-blue)', borderRadius: 10,
        padding: '0.75rem 1.5rem', marginBottom: '1.5rem',
        display: 'inline-block',
      }}>
        <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
          Asignar Actividades
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem', alignItems: 'start' }}>

        {/* ── COLUMNA IZQUIERDA: Búsqueda de alumno ── */}
        <div>
          <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Búsqueda de alumno
          </p>

          <input
            type="text"
            placeholder="🔍 Buscar alumno..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', background: '#f5efe6',
              border: '1px solid #d4c5b0', borderRadius: 8,
              padding: '0.65rem 0.85rem', fontSize: '0.875rem',
              outline: 'none', marginBottom: '0.75rem',
            }}
          />

          {errors.student && (
            <p style={{ color: '#dc2626', fontSize: '0.78rem', marginBottom: '0.5rem' }}>⚠ {errors.student}</p>
          )}

          {loadingStudents ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
              <Spinner size={28} />
            </div>
          ) : (
            <div style={{
              background: 'var(--utez-sand)',
              border: '1px solid var(--utez-sand-dark)',
              borderRadius: 12, overflow: 'hidden',
              maxHeight: 340, overflowY: 'auto',
            }}>
              {filtered.length === 0 ? (
                <p style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>
                  No se encontraron alumnos.
                </p>
              ) : filtered.map(student => (
                <div
                  key={student.userId}
                  onClick={() => setSelectedStudent(student)}
                  style={{
                    padding: '0.85rem 1rem',
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    cursor: 'pointer',
                    background: selectedStudent?.userId === student.userId
                      ? 'var(--utez-blue-light)'
                      : 'transparent',
                    borderBottom: '1px solid var(--utez-sand-dark)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => {
                    if (selectedStudent?.userId !== student.userId)
                      e.currentTarget.style.background = '#ede8df'
                  }}
                  onMouseLeave={e => {
                    if (selectedStudent?.userId !== student.userId)
                      e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: selectedStudent?.userId === student.userId
                      ? 'var(--utez-blue)' : '#94a3b8',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0,
                  }}>
                    {(student.fullName && student.fullName !== 'Sin perfil')
                      ? student.fullName.charAt(0).toUpperCase()
                      : student.email.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                      {student.fullName && student.fullName !== 'Sin perfil'
                        ? student.fullName : 'Sin nombre'}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {student.email}
                    </p>
                  </div>
                  {selectedStudent?.userId === student.userId && (
                    <span style={{ marginLeft: 'auto', color: 'var(--utez-blue)', fontSize: '1rem' }}>✓</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Alumno seleccionado */}
          {selectedStudent && (
            <div style={{
              marginTop: '0.75rem',
              background: 'var(--utez-blue-light)',
              border: '1px solid var(--utez-blue)',
              borderRadius: 8, padding: '0.6rem 0.85rem',
              fontSize: '0.82rem', color: 'var(--utez-blue)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span>✓ Seleccionado: <strong>{selectedStudent.fullName || selectedStudent.email}</strong></span>
              <button
                onClick={() => setSelectedStudent(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--utez-blue)', fontWeight: 700 }}
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* ── COLUMNA DERECHA: Formulario ── */}
        <div style={{
          background: 'var(--utez-sand)',
          border: '1px solid var(--utez-sand-dark)',
          borderRadius: 14, padding: '1.5rem',
        }}>
          <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Detalles de la actividad
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Título */}
            <div>
              <label style={lbl}>Título *</label>
              <input
                type="text"
                placeholder="Ej. Reporte Semanal 1"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                style={{ ...inp, borderColor: errors.title ? '#dc2626' : '#d4c5b0' }}
              />
              {errors.title && <p style={errStyle}>{errors.title}</p>}
            </div>

            {/* Descripción */}
            <div>
              <label style={lbl}>Descripción / Instrucciones *</label>
              <textarea
                placeholder="Describe las instrucciones de la actividad..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                rows={5}
                style={{
                  ...inp,
                  resize: 'vertical',
                  borderColor: errors.description ? '#dc2626' : '#d4c5b0',
                }}
              />
              {errors.description && <p style={errStyle}>{errors.description}</p>}
            </div>

            {/* Fecha de entrega */}
            <div>
              <label style={lbl}>Fecha de entrega *</label>
              <input
                type="datetime-local"
                value={form.dueDate}
                onChange={e => setForm({ ...form, dueDate: e.target.value })}
                style={{ ...inp, borderColor: errors.dueDate ? '#dc2626' : '#d4c5b0' }}
              />
              {errors.dueDate && <p style={errStyle}>{errors.dueDate}</p>}
            </div>

            {/* Mensajes */}
            {success && (
              <div style={{ background: '#dcfce7', border: '1px solid #16a34a', borderRadius: 8, padding: '0.6rem 1rem', color: '#166534', fontSize: '0.85rem' }}>
                ✓ {success}
              </div>
            )}
            {errorMsg && (
              <div style={{ background: '#fee2e2', border: '1px solid #dc2626', borderRadius: 8, padding: '0.6rem 1rem', color: '#991b1b', fontSize: '0.85rem' }}>
                ⚠ {errorMsg}
              </div>
            )}

            {/* Botones */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button
                type="submit"
                disabled={submitting}
                style={{
                  flex: 1, background: submitting ? '#94a3b8' : 'var(--utez-blue)',
                  color: '#fff', border: 'none', borderRadius: 8,
                  padding: '0.75rem', fontWeight: 700, fontSize: '0.95rem',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                {submitting ? 'Asignando...' : 'Asignar Actividad'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/advisor/students')}
                style={{
                  padding: '0.75rem 1.25rem', borderRadius: 8,
                  border: '2px solid var(--utez-blue)',
                  background: 'transparent', color: 'var(--utez-blue)',
                  fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

const lbl = {
  display: 'block', fontSize: '0.8rem',
  fontWeight: 600, color: 'var(--text-secondary)',
  marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.03em',
}
const inp = {
  width: '100%', background: '#f5efe6',
  border: '1px solid #d4c5b0', borderRadius: 8,
  padding: '0.65rem 0.85rem', fontSize: '0.875rem',
  color: 'var(--text-primary)', outline: 'none',
}
const errStyle = {
  color: '#dc2626', fontSize: '0.75rem', marginTop: 4,
}
