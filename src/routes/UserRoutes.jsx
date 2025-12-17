import { Routes, Route, Navigate } from 'react-router'
import {UserDashboard} from '../pages/UserDashboard'


export const UserRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserDashboard />} />
      {/* <Route path="profile" element={<UserProfile />} /> */}

      <Route path="/*" element={<Navigate to="/user" />} />
    </Routes>
  )
}
