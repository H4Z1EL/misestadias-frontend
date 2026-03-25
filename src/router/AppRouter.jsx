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

      {}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {}
      <Route path="/recover" element={<RecoverPage />} />

      {}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>

          {}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users"     element={<ComingSoon title="Gestión de Usuarios" />} />

          {}
          <Route path="/advisor/dashboard" element={<AdvisorDashboard />} />
          <Route path="/advisor/students"           element={<StudentsPage />} />
          <Route path="/advisor/students/:userId"   element={<StudentDetailPage />} />
          <Route path="/advisor/assign"    element={<ComingSoon title="Asignar Actividades" />} />

          {}
          <Route path="/student/dashboard"   element={<ComingSoon title="Mi Dashboard" />} />
          <Route path="/student/activities"  element={<ComingSoon title="Mis Actividades" />} />

          {}
          <Route path="/profile"             element={<ComingSoon title="Mi Perfil" />} />
          <Route path="/activities/:activityId"     element={<ActivityDetailPage />} />

        </Route>
      </Route>

      {}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  )
}
