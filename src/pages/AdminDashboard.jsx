import React from 'react'
import { Outlet } from 'react-router'

export const AdminDashboard = () => {
  return (
    <>
    <div>AdminDashboard</div>
    <p>Has iniciado sesion como: ADMIN</p>
    <Outlet />
    </>
  )
}
