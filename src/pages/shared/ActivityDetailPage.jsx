import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axiosConfig'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'

export default function ActivityDetailPage() {
  const { activityId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [activity, setActivity] = useState(null)
  const [comments, setComments] = useState([])
  const [loadingActivity, setLoadingActivity] = useState(true)
  const [loadingComments, setLoadingComments] = useState(true)
  const [newComment, setNewComment] = useState('')
  const [sendingComment, setSendingComment] = useState(false)
  const [changingStatus, setChangingStatus] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get(`/activities/${activityId}`)
        .then(r => setActivity(r.data))
        .catch(() => setError('No se pudo cargar la actividad.'))
        .finally(() => setLoadingActivity(false))

    loadComments()
  }, [activityId])

  const loadComments = () => {
    api.get(`/activities/${activityId}/comments`)
        .then(r => setComments(r.data))
        .catch(() => {})
        .finally(() => setLoadingComments(false))
  }

  const handleSendComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return
    setSendingComment(true)
    try {
      await api.post(`/activities/${activityId}/comments`, { content: newComment })
      setNewComment('')
      loadComments()
    } catch {
      setError('No se pudo enviar el comentario.')
    } finally {
      setSendingComment(false)
    }
  }

  const handleStatusChange = async (newStatus) => {
    setChangingStatus(true)
    try {
      const r = await api.put(`/activities/${activityId}/status`, { status: newStatus })
      setActivity(r.data)
    } catch {
      setError('No se pudo cambiar el estado.')
    } finally {
      setChangingStatus(false)
    }
  }

  const backRoute = user?.role === 'STUDENT'
      ? '/student/activities'
      : `/advisor/students/${activity?.studentId}`

  if (loadingActivity) return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
        <Spinner size={40} />
      </div>
  )

  if (error && !activity) return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>⚠ {error}</div>
  )

  return (
      <div>
        {}
        <button
            onClick={() => navigate(backRoute)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--utez-blue)', fontWeight: 600, fontSize: '0.9rem',
              marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: 6,
            }}
        >
          ← Volver
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

          {}
          <div>
            <div style={{
              background: 'var(--utez-blue)', borderRadius: 10,
              padding: '0.75rem 1.5rem', marginBottom: '1.25rem',
              display: 'inline-block',
            }}>
              <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>
                Detalles de la actividad
              </h2>
            </div>

            <div style={{
              background: 'var(--utez-sand)',
              border: '1px solid var(--utez-sand-dark)',
              borderRadius: 14, padding: '1.5rem',
            }}>
              {}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)', flex: 1, marginRight: 12 }}>
                  {activity?.title}
                </h3>
                <Badge type={activity?.status} />
              </div>

              {/* Fecha */}
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                📅 Fecha de entrega: <strong>{activity?.dueDate ? new Date(activity.dueDate).toLocaleDateString('es-MX', { dateStyle: 'long' }) : '—'}</strong>
              </p>

              {/* Descripción */}
              {activity?.description && (
                  <div style={{
                    background: '#c8d9e3', borderRadius: 8,
                    padding: '1rem', fontSize: '0.85rem',
                    color: 'var(--text-primary)', lineHeight: 1.6,
                    marginBottom: '1.25rem',
                  }}>
                    {activity.description}
                  </div>
              )}

              {/* Cambiar estado — solo ADVISOR y ADMIN */}
              {(user?.role === 'ADVISOR' || user?.role === 'ADMIN') && (
                  <div>
                    <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Cambiar estado
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {['PENDING', 'DELIVERED', 'LATE'].map(s => (
                          <button
                              key={s}
                              onClick={() => handleStatusChange(s)}
                              disabled={changingStatus || activity?.status === s}
                              style={{
                                padding: '5px 14px', borderRadius: 8,
                                border: activity?.status === s ? '2px solid var(--utez-blue)' : '2px solid transparent',
                                background: activity?.status === s ? 'var(--utez-blue-light)' : 'var(--utez-sand-dark)',
                                color: activity?.status === s ? 'var(--utez-blue)' : 'var(--text-secondary)',
                                fontSize: '0.8rem', fontWeight: 600,
                                cursor: activity?.status === s ? 'default' : 'pointer',
                                opacity: changingStatus ? 0.6 : 1,
                              }}
                          >
                            {s === 'PENDING' ? 'Pendiente' : s === 'DELIVERED' ? 'Entregado' : 'Tardío'}
                          </button>
                      ))}
                    </div>
                  </div>
              )}

              {error && (
                  <p style={{ color: '#dc2626', fontSize: '0.82rem', marginTop: '0.75rem' }}>⚠ {error}</p>
              )}
            </div>
          </div>

          {/* ── COLUMNA DERECHA: Comentarios ── */}
          <div>
            <div style={{
              background: 'var(--utez-blue)', borderRadius: 10,
              padding: '0.75rem 1.5rem', marginBottom: '1.25rem',
              display: 'inline-block',
            }}>
              <h2 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>
                Comentarios
              </h2>
            </div>

            {/* Lista de comentarios */}
            <div style={{
              background: 'var(--utez-blue-form)',
              border: '1px solid #a8c0cc',
              borderRadius: 14, padding: '1rem',
              marginBottom: '1rem',
              minHeight: 200,
              maxHeight: 360,
              overflowY: 'auto',
              display: 'flex', flexDirection: 'column', gap: '0.75rem',
            }}>
              {loadingComments ? (
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
                    <Spinner size={28} />
                  </div>
              ) : comments.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem', fontStyle: 'italic', fontSize: '0.85rem' }}>
                    No hay comentarios todavía. ¡Sé el primero!
                  </p>
              ) : (
                  comments.map(comment => {
                    const isMe = comment.authorEmail === user?.email
                    return (
                        <div
                            key={comment.commentId}
                            style={{
                              alignSelf: isMe ? 'flex-end' : 'flex-start',
                              maxWidth: '80%',
                            }}
                        >
                          <div style={{
                            background: isMe ? 'var(--utez-blue)' : '#fff',
                            color: isMe ? '#fff' : 'var(--text-primary)',
                            borderRadius: isMe ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                            padding: '0.6rem 0.85rem',
                            fontSize: '0.85rem',
                            boxShadow: 'var(--shadow)',
                          }}>
                            {comment.content}
                          </div>
                          <p style={{
                            fontSize: '0.7rem', color: 'var(--text-muted)',
                            marginTop: 3,
                            textAlign: isMe ? 'right' : 'left',
                          }}>
                            {isMe ? 'Tú' : comment.authorEmail} · {comment.authorRole} · {new Date(comment.createdAt).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                    )
                  })
              )}
            </div>

            {}
            <form onSubmit={handleSendComment} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                  type="text"
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder="Escribe un comentario..."
                  style={{
                    flex: 1,
                    background: '#f5efe6',
                    border: '1px solid #d4c5b0',
                    borderRadius: 8, padding: '0.65rem 0.85rem',
                    fontSize: '0.875rem', outline: 'none',
                  }}
              />
              <button
                  type="submit"
                  disabled={sendingComment || !newComment.trim()}
                  style={{
                    background: 'var(--utez-blue)', color: '#fff',
                    border: 'none', borderRadius: 8,
                    padding: '0 1.25rem', fontWeight: 600,
                    cursor: sendingComment || !newComment.trim() ? 'not-allowed' : 'pointer',
                    opacity: sendingComment || !newComment.trim() ? 0.6 : 1,
                    fontSize: '0.9rem',
                  }}
              >
                {sendingComment ? '...' : 'Enviar'}
              </button>
            </form>
          </div>
        </div>
      </div>
  )
}
