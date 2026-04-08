import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import MetricCard from '../../components/dashboard/MetricCard'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ total: 0, students: 0, advisors: 0 })
  const [recentStudents, setRecentStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/users')
      .then(r => {
        const all = r.data
        setStats({
          total: all.length,
          students: all.filter(u => u.role === 'STUDENT').length,
          advisors: all.filter(u => u.role === 'ADVISOR').length,
        })
        setRecentStudents(all.filter(u => u.role === 'STUDENT').slice(0, 5))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <Spinner size={40} />
    </div>
  )

  return (
    <div>
      {/* Métricas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <MetricCard icon="👥" label="Usuarios totales" value={stats.total} color="var(--utez-blue)" />
        <MetricCard icon="🎓" label="Alumnos" value={stats.students} color="#16a34a" sublabel="En estadías" />
        <MetricCard icon="👨‍🏫" label="Asesores" value={stats.advisors} color="#d97706" />
      </div>

      {/* Alumnos recientes */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 style={{ fontWeight: 700, color: 'var(--utez-blue)', fontSize: '1rem' }}>
          Alumnos registrados
        </h2>
        <button
          onClick={() => navigate('/admin/users')}
          style={{
            background: 'none', border: 'none', color: 'var(--utez-blue)',
            fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
          }}
        >
          Ver todos →
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {recentStudents.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No hay alumnos registrados.</p>
        ) : recentStudents.map(u => (
          <div
            key={u.userId}
            onClick={() => navigate(`/advisor/students/${u.userId}`)}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'var(--utez-blue)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: '0.9rem',
              }}>
                {(u.fullName && u.fullName !== 'Sin perfil')
                  ? u.fullName.charAt(0).toUpperCase()
                  : u.email.charAt(0).toUpperCase()}
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                  {u.fullName && u.fullName !== 'Sin perfil' ? u.fullName : 'Sin nombre'}
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.email}</p>
              </div>
            </div>
            <Badge type={u.role} />
          </div>
        ))}
      </div>
    </div>
  )
}
