import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute, PublicRoute } from './ProtectedRoute'

import MainLayout from '../layouts/MainLayout'
import LoginPage from '../pages/LoginPage'
import RecoverPage from '../pages/RecoverPage'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdvisorDashboard from '../pages/advisor/AdvisorDashboard'
import StudentsPage from '../pages/advisor/StudentsPage'
import StudentDetailPage from '../pages/advisor/StudentDetailPage'
import ActivityDetailPage from '../pages/shared/ActivityDetailPage'
import AssignActivityPage from '../pages/advisor/AssignActivityPage'
import ProfilePage from '../pages/shared/ProfilePage'

// Placeholder para módulos siguientes
const ComingSoon = ({ title }) => (
  <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
    <p style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}></p>
    <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{title}</p>
    <p style={{ fontSize: '0.85rem', marginTop: 4 }}>Se implementa en el siguiente módulo</p>
  </div>
)

export default function AppRouter() {
  return (
    <Routes>

      {/* Raíz → login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* ── RUTAS PÚBLICAS ── */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Recuperar contraseña — pública (no tiene token) */}
      <Route path="/recover" element={<RecoverPage />} />

      {/* ── RUTAS PROTEGIDAS CON LAYOUT ── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>

          {/* ADMIN */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users"     element={<ComingSoon title="Gestión de Usuarios" />} />

          {/* ADVISOR */}
          <Route path="/advisor/dashboard" element={<AdvisorDashboard />} />
          <Route path="/advisor/students"           element={<StudentsPage />} />
          <Route path="/advisor/students/:userId"   element={<StudentDetailPage />} />
          <Route path="/advisor/assign"    element={<AssignActivityPage />} />

          {/* STUDENT */}
          <Route path="/student/dashboard"   element={<ComingSoon title="Mi Dashboard" />} />
          <Route path="/student/activities"  element={<ComingSoon title="Mis Actividades" />} />

          {/* COMPARTIDAS */}
          <Route path="/profile"             element={<ProfilePage />} />
          <Route path="/activities/:activityId"     element={<ActivityDetailPage />} />

        </Route>
      </Route>

      {/* Cualquier ruta desconocida → login */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  )
}
