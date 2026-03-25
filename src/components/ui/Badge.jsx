const variants = {
  PENDING:   { bg: '#fef9c3', color: '#854d0e', label: 'Pendiente' },
  DELIVERED: { bg: '#dcfce7', color: '#166534', label: 'Entregado' },
  LATE:      { bg: '#fee2e2', color: '#991b1b', label: 'Tardío' },
  ADMIN:     { bg: '#ede9fe', color: '#5b21b6', label: 'Admin' },
  ADVISOR:   { bg: '#dbeafe', color: '#1e40af', label: 'Asesor' },
  STUDENT:   { bg: '#d1fae5', color: '#065f46', label: 'Alumno' },
}

export default function Badge({ type }) {
  const v = variants[type] || { bg: '#f1f5f9', color: '#475569', label: type }
  return (
    <span style={{
      background: v.bg, color: v.color,
      padding: '2px 10px', borderRadius: 99,
      fontSize: '0.75rem', fontWeight: 600,
    }}>
      {v.label}
    </span>
  )
}
