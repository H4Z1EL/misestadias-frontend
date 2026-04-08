import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import MetricCard from '../../components/dashboard/MetricCard'
import Badge from '../../components/ui/Badge'
import Spinner from '../../components/ui/Spinner'

export default function AdvisorDashboard() {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [allActivities, setAllActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Cargar alumnos
    api.get('/users/students').then(async r => {
      const studs = r.data
      setStudents(studs)

      // 2. Cargar actividades de TODOS los alumnos
      const actPromises = studs.map(s =>
        api.get(`/activities/student/${s.userId}`)
          .then(a => a.data)
          .catch(() => [])
      )
      const results = await Promise.all(actPromises)
      setAllActivities(results.flat())
    })
    .catch(() => {})
    .finally(() => setLoading(false))
  }, [])

  const pending   = allActivities.filter(a => a.status === 'PENDING').length
  const delivered = allActivities.filter(a => a.status === 'DELIVERED').length
  const late      = allActivities.filter(a => a.status === 'LATE').length

  // Actividades recientes ordenadas por fecha de creación
  const recent = [...allActivities]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <Spinner size={40} />
    </div>
  )

  return (
    <div>
      {/* Métricas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <MetricCard icon="🎓" label="Alumnos asignados" value={students.length} color="var(--utez-blue)" />
        <MetricCard icon="⏳" label="Pendientes" value={pending} color="#d97706" sublabel="Sin revisar" />
        <MetricCard icon="✅" label="Entregadas" value={delivered} color="#16a34a" />
        <MetricCard icon="🚨" label="Tardías" value={late} color="#dc2626" sublabel="Urgente" />
      </div>

      {/* Actividades recientes de alumnos */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 style={{ fontWeight: 700, color: 'var(--utez-blue)', fontSize: '1rem' }}>
          Actividades recientes de mis alumnos
        </h2>
        <button
          onClick={() => navigate('/advisor/students')}
          style={{ background: 'none', border: 'none', color: 'var(--utez-blue)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}
        >
          Ver alumnos →
        </button>
      </div>

      {recent.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
          No hay actividades registradas todavía.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recent.map(act => (
            <div
              key={act.activityId}
              onClick={() => navigate(`/activities/${act.activityId}`)}
              style={{
                background: 'var(--utez-sand)',
                border: '1px solid var(--utez-sand-dark)',
                borderRadius: 12, padding: '0.85rem 1.25rem',
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer', transition: 'box-shadow 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>{act.title}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {act.studentName} · Entrega: {new Date(act.dueDate).toLocaleDateString('es-MX')}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Badge type={act.status} />
                <span style={{ color: 'var(--utez-blue)' }}>→</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
