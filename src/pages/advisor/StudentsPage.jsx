import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'

export default function StudentsPage() {
    const navigate = useNavigate()
    const [students, setStudents] = useState([])
    const [filtered, setFiltered] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')

    useEffect(() => {
        api.get('/users/students')
            .then(r => {
                setStudents(r.data)
                setFiltered(r.data)
            })
            .catch(() => setError('No se pudo cargar la lista de alumnos.'))
            .finally(() => setLoading(false))
    }, [])

    // Filtro manejado directamente en el onChange — sin segundo useEffect
    const handleSearch = (value) => {
        setSearch(value)
        const q = value.toLowerCase()
        setFiltered(
            students.filter(s =>
                s.fullName?.toLowerCase().includes(q) ||
                s.email?.toLowerCase().includes(q) ||
                s.matricula?.toLowerCase().includes(q)
            )
        )
    }

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <Spinner size={40} />
        </div>
    )

    if (error) return (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>
            ⚠ {error}
        </div>
    )

    return (
        <div>
            {/* Encabezado */}
            <div style={{
                background: 'var(--utez-blue)', borderRadius: 10,
                padding: '0.75rem 1.5rem', marginBottom: '1.5rem',
                display: 'inline-block',
            }}>
                <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                    Alumnos asignados
                </h2>
            </div>

            {/* Buscador */}
            <div style={{ marginBottom: '1.5rem' }}>
                <input
                    type="text"
                    placeholder="🔍 Buscar por nombre, email o matrícula..."
                    value={search}
                    onChange={e => handleSearch(e.target.value)}
                    style={{
                        width: '100%', maxWidth: 420,
                        background: '#f5efe6',
                        border: '1px solid #d4c5b0',
                        borderRadius: 8, padding: '0.65rem 1rem',
                        fontSize: '0.9rem', outline: 'none',
                    }}
                />
            </div>

            {/* Sin resultados */}
            {filtered.length === 0 && (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                    {search ? 'No se encontraron alumnos con ese criterio.' : 'No hay alumnos registrados.'}
                </p>
            )}

            {/* Grid de tarjetas */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '1rem',
            }}>
                {filtered.map(student => (
                    <div
                        key={student.userId}
                        onClick={() => navigate(`/advisor/students/${student.userId}`)}
                        style={{
                            background: 'var(--utez-sand)',
                            border: '1px solid var(--utez-sand-dark)',
                            borderRadius: 14, padding: '1.25rem',
                            cursor: 'pointer',
                            transition: 'box-shadow 0.15s, transform 0.15s',
                            position: 'relative',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                            e.currentTarget.style.transform = 'translateY(-2px)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.boxShadow = 'none'
                            e.currentTarget.style.transform = 'translateY(0)'
                        }}
                    >
                        {/* Avatar */}
                        <div style={{
                            width: 44, height: 44, borderRadius: '50%',
                            background: 'var(--utez-blue)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: 700, fontSize: '1.1rem',
                            marginBottom: '0.75rem',
                        }}>
                            {(student.fullName && student.fullName !== 'Sin perfil')
                                ? student.fullName.charAt(0).toUpperCase()
                                : student.email.charAt(0).toUpperCase()}
                        </div>

                        <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2, color: 'var(--text-primary)' }}>
                            {student.fullName && student.fullName !== 'Sin perfil' ? student.fullName : 'Sin nombre'}
                        </p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                            {student.email}
                        </p>

                        {student.major && (
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 2 }}>
                                📚 {student.major}
                            </p>
                        )}
                        {student.companyName && (
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 2 }}>
                                🏢 {student.companyName}
                            </p>
                        )}
                        {!student.major && !student.companyName && (
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                Perfil incompleto
                            </p>
                        )}

                        {/* Flecha */}
                        <div style={{
                            position: 'absolute', bottom: 12, right: 14,
                            width: 28, height: 28, borderRadius: '50%',
                            background: 'var(--utez-blue)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontSize: '0.85rem',
                        }}>
                            ↓
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
