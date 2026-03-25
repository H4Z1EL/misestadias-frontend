import MetricCard from '../../components/dashboard/MetricCard'

export default function AdminDashboard() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <MetricCard icon="👥" label="Usuarios totales" value="—" color="var(--utez-blue)" sublabel="Alumnos y asesores" />
        <MetricCard icon="📚" label="Actividades activas" value="—" color="#d97706" />
        <MetricCard icon="✅" label="Completadas" value="—" color="#16a34a" />
        <MetricCard icon="🚨" label="Tardías" value="—" color="#dc2626" sublabel="Requieren atención" />
      </div>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
        Panel de administración — gestión de usuarios disponible en el menú.
      </p>
    </div>
  )
}
