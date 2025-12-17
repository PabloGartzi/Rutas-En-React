import { Routes, Route, Navigate } from 'react-router'
import {AdminDashboard} from '../pages/AdminDashboard'

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminDashboard />} />
      {/* <Route path="users" element={<AdminUsers />} /> */}
      {/* <Route path="settings" element={<AdminSettings />} /> */}

      <Route path="/*" element={<Navigate to="/admin" />} />
    </Routes>
  )
}
