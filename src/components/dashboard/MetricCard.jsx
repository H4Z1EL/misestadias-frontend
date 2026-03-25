export default function MetricCard({ icon, label, value, color = 'var(--utez-blue)', sublabel }) {
  return (
    <div style={{
      background: 'var(--utez-sand)',
      border: '1px solid var(--utez-sand-dark)',
      borderRadius: 14,
      padding: '1.25rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      boxShadow: 'var(--shadow)',
    }}>
      <div style={{
        width: 48, height: 48,
        borderRadius: 12,
        background: color + '22',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {label}
        </p>
        <p style={{ fontSize: '1.8rem', fontWeight: 700, color, lineHeight: 1.1 }}>
          {value ?? '—'}
        </p>
        {sublabel && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{sublabel}</p>}
      </div>
    </div>
  )
}
