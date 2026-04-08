import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'

export default function StudentDetailPage() {
    const { userId } = useParams()
    const navigate = useNavigate()

    const [profile, setProfile] = useState(null)
    const [activities, setActivities] = useState([])
    const [loadingProfile, setLoadingProfile] = useState(true)
    const [loadingActivities, setLoadingActivities] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        api.get(`/profiles/${userId}`)
            .then(r => {
                setProfile(r.data)
                // Solo cargar actividades si es STUDENT
                if (r.data.role === 'STUDENT') {
                    api.get(`/activities/student/${userId}`)
                        .then(a => setActivities(a.data))
                        .catch(() => {})
                        .finally(() => setLoadingActivities(false))
                } else {
                    setLoadingActivities(false)
                }
            })
            .catch(() => setError('No se pudo cargar el perfil.'))
            .finally(() => setLoadingProfile(false))
    }, [userId])

    if (loadingProfile) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <Spinner size={40} />
        </div>
    )

    if (error) return (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>⚠ {error}</div>
    )

    const isStudent = profile?.role === 'STUDENT'

    return (
        <div>
            {/* Botón volver */}
            <button
                onClick={() => navigate(-1)}
                style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--utez-blue)', fontWeight: 600, fontSize: '0.9rem',
                    marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: 6,
                }}
            >
                ← Volver
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: isStudent ? '1fr 2fr' : '1fr', gap: '1.5rem', alignItems: 'start' }}>

                {/* ── Perfil ── */}
                <div style={{
                    background: 'var(--utez-sand)',
                    border: '1px solid var(--utez-sand-dark)',
                    borderRadius: 14, padding: '1.5rem',
                }}>
                    {/* Avatar + nombre + rol */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                        <div style={{
                            width: 56, height: 56, borderRadius: '50%',
                            background: 'var(--utez-blue)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: 700, fontSize: '1.4rem', flexShrink: 0,
                        }}>
                            {profile?.fullName?.charAt(0)?.toUpperCase() || profile?.email?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                                {profile?.fullName && profile.fullName !== 'Sin perfil' ? profile.fullName : 'Sin nombre'}
                            </p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{profile?.email}</p>
                            <Badge type={profile?.role} />
                        </div>
                    </div>

                    <Section title="Información Personal">
                        <Field label="Edad" value={profile?.age} />
                        <Field label="Teléfono" value={profile?.phone} />
                    </Section>

                    {isStudent && (
                        <>
                            <Section title="Contacto de Emergencia">
                                <Field label="Nombre" value={profile?.emergencyContactName} />
                                <Field label="Teléfono" value={profile?.emergencyContactPhone} />
                                <Field label="Parentesco" value={profile?.emergencyContactRelation} />
                            </Section>

                            <Section title="Información Escolar">
                                <Field label="Carrera" value={profile?.major} />
                                <Field label="División" value={profile?.division} />
                                <Field label="Matrícula" value={profile?.matricula} />
                                <Field label="Cuatrimestre" value={profile?.term} />
                            </Section>

                            <Section title="Información de Estadías">
                                <Field label="Empresa" value={profile?.companyName} />
                                <Field label="Asesor" value={profile?.advisorName} />
                            </Section>
                        </>
                    )}
                </div>

                {/* ── Actividades (solo si es STUDENT) ── */}
                {isStudent && (
                    <div>
                        <div style={{
                            background: 'var(--utez-blue)', borderRadius: 10,
                            padding: '0.75rem 1.5rem', marginBottom: '1.25rem',
                            display: 'inline-block',
                        }}>
                            <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>
                                Actividades Registradas
                            </h2>
                        </div>

                        {loadingActivities ? (
                            <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                                <Spinner size={32} />
                            </div>
                        ) : activities.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                Este alumno no tiene actividades registradas.
                            </p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {activities.map(act => (
                                    <div
                                        key={act.activityId}
                                        onClick={() => navigate(`/activities/${act.activityId}`)}
                                        style={{
                                            background: 'var(--utez-blue-form)',
                                            border: '1px solid #a8c0cc',
                                            borderRadius: 12, padding: '1rem 1.25rem',
                                            display: 'flex', alignItems: 'center',
                                            justifyContent: 'space-between',
                                            cursor: 'pointer', transition: 'box-shadow 0.15s',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                                        onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                                    >
                                        <div>
                                            <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 3 }}>{act.title}</p>
                                            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                                Entrega: {new Date(act.dueDate).toLocaleDateString('es-MX')}
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <Badge type={act.status} />
                                            <span style={{ color: 'var(--utez-blue)', fontSize: '1.1rem' }}>→</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

function Section({ title, children }) {
    return (
        <div style={{ marginBottom: '1rem' }}>
            <p style={{
                fontSize: '0.75rem', fontWeight: 700, color: 'var(--utez-blue)',
                textTransform: 'uppercase', letterSpacing: '0.06em',
                marginBottom: '0.5rem', borderBottom: '1px solid var(--utez-sand-dark)', paddingBottom: 4,
            }}>
                {title}
            </p>
            <div style={{ background: '#c8d9e3', borderRadius: 8, padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {children}
            </div>
        </div>
    )
}

function Field({ label, value }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}:</span>
            <span style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)', fontStyle: value ? 'normal' : 'italic' }}>
        {value || '—'}
      </span>
        </div>
    )
}
