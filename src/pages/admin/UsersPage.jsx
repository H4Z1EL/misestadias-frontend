import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'

export default function UsersPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [advisors, setAdvisors] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', role: 'STUDENT', fullName: '', advisorName: '' })
  const [formErrors, setFormErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [deactivating, setDeactivating] = useState(null)

  const loadUsers = () => {
    setLoading(true)
    api.get('/users')
        .then(r => {
          setUsers(r.data)
          setFiltered(r.data)
          // Extraer asesores para el dropdown
          setAdvisors(r.data.filter(u => u.role === 'ADVISOR'))
        })
        .catch(() => setErrorMsg('No se pudo cargar la lista.'))
        .finally(() => setLoading(false))
  }

  useEffect(() => { loadUsers() }, [])

  const applyFilters = (q, role, list = users) => {
    let result = list
    if (role !== 'ALL') result = result.filter(u => u.role === role)
    if (q) result = result.filter(u =>
        u.fullName?.toLowerCase().includes(q.toLowerCase()) ||
        u.email?.toLowerCase().includes(q.toLowerCase())
    )
    setFiltered(result)
  }

  const handleSearch = (v) => { setSearch(v); applyFilters(v, roleFilter) }
  const handleRoleFilter = (r) => { setRoleFilter(r); applyFilters(search, r) }

  const validateForm = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'El nombre es obligatorio.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email inválido.'
    if (!form.password || form.password.length < 4) e.password = 'Mínimo 4 caracteres.'
    if (form.role === 'STUDENT' && !form.advisorName) e.advisorName = 'Selecciona un asesor.'
    return e
  }

  const handleCreate = async (ev) => {
    ev.preventDefault()
    setSuccessMsg(''); setErrorMsg('')
    const e = validateForm()
    setFormErrors(e)
    if (Object.keys(e).length > 0) return

    setSubmitting(true)
    try {
      await api.post('/users', {
        email: form.email,
        password: form.password,
        role: form.role,
        fullName: form.fullName,
      })

      // Si es alumno y tiene asesor asignado, actualizar su perfil con el nombre del asesor
      if (form.role === 'STUDENT' && form.advisorName) {
        // Buscamos el userId del nuevo alumno
        const usersRes = await api.get('/users')
        const newUser = usersRes.data.find(u => u.email === form.email)
        if (newUser) {
          // Necesitamos logearnos como ese usuario para actualizar su perfil
          // En su lugar usamos el endpoint de admin para actualizar directamente
          await api.put(`/profiles`, { advisorName: form.advisorName })
        }
      }

      setSuccessMsg(`Usuario ${form.email} creado exitosamente.`)
      setForm({ email: '', password: '', role: 'STUDENT', fullName: '', advisorName: '' })
      setShowForm(false)
      setFormErrors({})
      loadUsers()
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error al crear el usuario.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeactivate = async (userId, email) => {
    if (!window.confirm(`¿Desactivar al usuario ${email}? Esta acción se puede revertir desde la base de datos.`)) return
    setDeactivating(userId)
    try {
      await api.delete(`/users/${userId}`)
      setSuccessMsg(`Usuario ${email} desactivado correctamente.`)
      loadUsers()
    } catch {
      setErrorMsg('No se pudo desactivar el usuario.')
    } finally {
      setDeactivating(null)
    }
  }

  return (
      <div>
        {/* Encabezado */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ background: 'var(--utez-blue)', borderRadius: 10, padding: '0.75rem 1.5rem' }}>
            <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>Lista de usuarios</h2>
          </div>
          <button
              onClick={() => { setShowForm(!showForm); setFormErrors({}); setSuccessMsg(''); setErrorMsg('') }}
              style={{
                background: showForm ? '#ef4444' : 'var(--utez-blue)', color: '#fff',
                border: 'none', borderRadius: 8, padding: '0.6rem 1.25rem',
                fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
              }}
          >
            {showForm ? '✕ Cancelar' : '+ Nuevo usuario'}
          </button>
        </div>

        {/* Mensajes */}
        {successMsg && (
            <div style={{ background: '#dcfce7', border: '1px solid #16a34a', borderRadius: 8, padding: '0.6rem 1rem', color: '#166534', fontSize: '0.85rem', marginBottom: '1rem' }}>
              ✓ {successMsg}
            </div>
        )}
        {errorMsg && (
            <div style={{ background: '#fee2e2', border: '1px solid #dc2626', borderRadius: 8, padding: '0.6rem 1rem', color: '#991b1b', fontSize: '0.85rem', marginBottom: '1rem' }}>
              ⚠ {errorMsg}
            </div>
        )}

        {/* Formulario crear usuario */}
        {showForm && (
            <div style={{
              background: 'var(--utez-sand)', border: '1px solid var(--utez-sand-dark)',
              borderRadius: 14, padding: '1.5rem', marginBottom: '1.5rem',
            }}>
              <h3 style={{ fontWeight: 700, color: 'var(--utez-blue)', marginBottom: '1rem', fontSize: '1rem' }}>
                Crear nuevo usuario
              </h3>
              <form onSubmit={handleCreate}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={lbl}>Nombre completo *</label>
                    <input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}
                           placeholder="Nombre completo" style={inp(formErrors.fullName)} />
                    {formErrors.fullName && <p style={errStyle}>{formErrors.fullName}</p>}
                  </div>
                  <div>
                    <label style={lbl}>Correo electrónico *</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                           placeholder="correo@ejemplo.com" style={inp(formErrors.email)} />
                    {formErrors.email && <p style={errStyle}>{formErrors.email}</p>}
                  </div>
                  <div>
                    <label style={lbl}>Contraseña *</label>
                    <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                           placeholder="Mínimo 4 caracteres" style={inp(formErrors.password)} />
                    {formErrors.password && <p style={errStyle}>{formErrors.password}</p>}
                  </div>
                  <div>
                    <label style={lbl}>Rol *</label>
                    <select
                        value={form.role}
                        onChange={e => setForm({ ...form, role: e.target.value, advisorName: '' })}
                        style={{ ...inp(), cursor: 'pointer' }}
                    >
                      <option value="STUDENT">Alumno</option>
                      <option value="ADVISOR">Asesor</option>
                      <option value="ADMIN">Administrador</option>
                    </select>
                  </div>

                  {/* Selector de asesor — solo aparece si rol es STUDENT */}
                  {form.role === 'STUDENT' && (
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={lbl}>Asesor asignado *</label>
                        <select
                            value={form.advisorName}
                            onChange={e => setForm({ ...form, advisorName: e.target.value })}
                            style={{ ...inp(formErrors.advisorName), cursor: 'pointer' }}
                        >
                          <option value="">-- Selecciona un asesor --</option>
                          {advisors.map(a => (
                              <option key={a.userId} value={a.fullName && a.fullName !== 'Sin perfil' ? a.fullName : a.email}>
                                {a.fullName && a.fullName !== 'Sin perfil' ? a.fullName : a.email}
                              </option>
                          ))}
                        </select>
                        {formErrors.advisorName && <p style={errStyle}>{formErrors.advisorName}</p>}
                        {advisors.length === 0 && (
                            <p style={{ fontSize: '0.75rem', color: '#d97706', marginTop: 4 }}>
                              ⚠ No hay asesores registrados. Crea un asesor primero.
                            </p>
                        )}
                      </div>
                  )}
                </div>

                <button type="submit" disabled={submitting} style={{
                  background: submitting ? '#94a3b8' : 'var(--utez-blue)', color: '#fff',
                  border: 'none', borderRadius: 8, padding: '0.7rem 2rem',
                  fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer',
                }}>
                  {submitting ? 'Creando...' : 'Crear usuario'}
                </button>
              </form>
            </div>
        )}

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
              type="text" placeholder="🔍 Buscar..." value={search}
              onChange={e => handleSearch(e.target.value)}
              style={{ flex: 1, minWidth: 180, maxWidth: 320, background: '#f5efe6', border: '1px solid #d4c5b0', borderRadius: 8, padding: '0.65rem 1rem', fontSize: '0.875rem', outline: 'none' }}
          />
          {['ALL', 'ADMIN', 'ADVISOR', 'STUDENT'].map(role => (
              <button key={role} onClick={() => handleRoleFilter(role)} style={{
                padding: '6px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                border: roleFilter === role ? '2px solid var(--utez-blue)' : '2px solid transparent',
                background: roleFilter === role ? 'var(--utez-blue-light)' : 'var(--utez-sand)',
                color: roleFilter === role ? 'var(--utez-blue)' : 'var(--text-secondary)',
              }}>
                {role === 'ALL' ? 'Todos' : role === 'ADVISOR' ? 'Asesores' : role === 'STUDENT' ? 'Alumnos' : 'Admin'}
              </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {filtered.length} usuario{filtered.length !== 1 ? 's' : ''}
        </span>
        </div>

        {/* Lista */}
        {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><Spinner size={40} /></div>
        ) : filtered.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No se encontraron usuarios.</p>
        ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
              {filtered.map(user => (
                  <div key={user.userId} style={{
                    background: 'var(--utez-sand)', border: '1px solid var(--utez-sand-dark)',
                    borderRadius: 14, padding: '1.25rem',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%', background: 'var(--utez-blue)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem',
                    }}>
                      {(user.fullName && user.fullName !== 'Sin perfil')
                          ? user.fullName.charAt(0).toUpperCase()
                          : user.email.charAt(0).toUpperCase()}
                    </div>
                    <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>
                      {user.fullName && user.fullName !== 'Sin perfil' ? user.fullName : 'Sin nombre'}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 8 }}>{user.email}</p>
                    {user.advisorName && (
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                          👨‍🏫 {user.advisorName}
                        </p>
                    )}
                    <Badge type={user.role} />
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.85rem' }}>
                      <button
                          onClick={() => navigate(`/advisor/students/${user.userId}`)}
                          style={{ flex: 1, background: 'var(--utez-blue)', color: '#fff', border: 'none', borderRadius: 8, padding: '5px 0', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Ver perfil
                      </button>
                      <button
                          onClick={() => handleDeactivate(user.userId, user.email)}
                          disabled={deactivating === user.userId}
                          style={{
                            flex: 1, background: '#fee2e2', color: '#dc2626',
                            border: '1px solid #fca5a5', borderRadius: 8, padding: '5px 0',
                            fontSize: '0.78rem', fontWeight: 600,
                            cursor: deactivating === user.userId ? 'not-allowed' : 'pointer',
                            opacity: deactivating === user.userId ? 0.6 : 1,
                          }}
                      >
                        {deactivating === user.userId ? '...' : 'Desactivar'}
                      </button>
                    </div>
                  </div>
              ))}
            </div>
        )}
      </div>
  )
}

const lbl = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.03em' }
const inp = (hasError) => ({
  width: '100%', background: '#f5efe6', border: `1px solid ${hasError ? '#dc2626' : '#d4c5b0'}`,
  borderRadius: 8, padding: '0.6rem 0.75rem', fontSize: '0.875rem', color: 'var(--text-primary)', outline: 'none',
})
const errStyle = { color: '#dc2626', fontSize: '0.72rem', marginTop: 3 }
