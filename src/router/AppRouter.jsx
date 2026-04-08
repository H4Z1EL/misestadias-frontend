import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute, PublicRoute } from './ProtectedRoute'

import MainLayout from '../layouts/MainLayout'
import LoginPage from '../pages/LoginPage'
import RecoverPage from '../pages/RecoverPage'

// Admin
import AdminDashboard from '../pages/admin/AdminDashboard'
import UsersPage from '../pages/admin/UsersPage'

// Advisor
import AdvisorDashboard from '../pages/advisor/AdvisorDashboard'
import StudentsPage from '../pages/advisor/StudentsPage'
import StudentDetailPage from '../pages/advisor/StudentDetailPage'
import AssignActivityPage from '../pages/advisor/AssignActivityPage'

// Shared
import ActivityDetailPage from '../pages/shared/ActivityDetailPage'
import ProfilePage from '../pages/shared/ProfilePage'

const ComingSoon = ({ title }) => (
  <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
    <p style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🚧</p>
    <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{title}</p>
    <p style={{ fontSize: '0.85rem', marginTop: 4 }}>Próximamente</p>
  </div>
)

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Públicas */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>
      <Route path="/recover" element={<RecoverPage />} />

      {/* Protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>

          {/* ADMIN */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users"     element={<UsersPage />} />

          {/* ADVISOR */}
          <Route path="/advisor/dashboard"          element={<AdvisorDashboard />} />
          <Route path="/advisor/students"           element={<StudentsPage />} />
          <Route path="/advisor/students/:userId"   element={<StudentDetailPage />} />
          <Route path="/advisor/assign"             element={<AssignActivityPage />} />

          {/* STUDENT */}
          <Route path="/student/dashboard"          element={<ComingSoon title="Mi Dashboard" />} />
          <Route path="/student/activities"         element={<ComingSoon title="Mis Actividades" />} />

          {/* COMPARTIDAS */}
          <Route path="/profile"                    element={<ProfilePage />} />
          <Route path="/activities/:activityId"     element={<ActivityDetailPage />} />

        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
