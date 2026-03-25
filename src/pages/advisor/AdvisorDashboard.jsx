import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { activityService } from '../../api/activityService'
import { useAuth } from '../../context/AuthContext'
import MetricCard from '../../components/dashboard/MetricCard'
import Badge from '../../components/ui/Badge'
import Spinner from '../../components/ui/Spinner'

export default function AdvisorDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    activityService.getByStudent(user?.userId)
      .then(r => setActivities(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  const pending = activities.filter(a => a.status === 'PENDING').length
  const delivered = activities.filter(a => a.status === 'DELIVERED').length
  const late = activities.filter(a => a.status === 'LATE').length

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <Spinner size={40} />
    </div>
  )

  return (
    <div>
      {/* Métricas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <MetricCard icon="📋" label="Total actividades" value={activities.length} color="var(--utez-blue)" />
        <MetricCard icon="⏳" label="Pendientes" value={pending} color="#d97706" sublabel="Requieren revisión" />
        <MetricCard icon="✅" label="Entregadas" value={delivered} color="#16a34a" />
        <MetricCard icon="🚨" label="Tardías" value={late} color="#dc2626" sublabel="Urgente" />
      </div>

      {/* Lista reciente */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 style={{ fontWeight: 700, color: 'var(--utez-blue)', fontSize: '1.1rem' }}>
          Actividades recientes
        </h2>
      </div>

      {activities.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
          No hay actividades registradas todavía.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {activities.slice(0, 5).map(act => (
            <div
              key={act.activityId}
              onClick={() => navigate(`/activities/${act.activityId}`)}
              style={{
                background: 'var(--utez-sand)',
                border: '1px solid var(--utez-sand-dark)',
                borderRadius: 12,
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'box-shadow 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{act.title}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Entrega: {new Date(act.dueDate).toLocaleDateString('es-MX')}
                </p>
              </div>
              <Badge type={act.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
