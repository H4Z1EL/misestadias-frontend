export default function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'var(--utez-sand)',
      border: '1px solid var(--utez-sand-dark)',
      borderRadius: 14,
      padding: '1.25rem',
      boxShadow: 'var(--shadow)',
      ...style,
    }}>
      {children}
    </div>
  )
}
