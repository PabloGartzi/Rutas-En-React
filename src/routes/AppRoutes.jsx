import React from 'react'
import {AdminRoutes} from "./AdminRoutes"
import {UserRoutes} from "./UserRoutes"
import {PublicRoutes} from "./PublicRoutes"
import { ProtectedRoute } from '../components/ProtectedRoute'
import { Route, Routes, Navigate, Outlet } from 'react-router'

// import {HomePage} from "../pages/HomePage"
// import {LoginPage} from "../pages/LoginPage"
// import {RegisterPage} from "../pages/RegisterPage"
// import { LayoutPublic } from '../pages/LayoutPublic'

export const AppRoutes = () => {
  return (
    <Routes>
        {/* <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} /> */}
        <Route 
            path='/' 
            element={
                <PublicRoutes />
            } 
        />
        {/* <Route path='/' element={<LayoutPublic />}>
            <Route index element={<HomePage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/register' element={<RegisterPage />} />
            <Route path="/*" element={<Navigate to="/" />} />
        </Route> */}


        <Route 
            path='admin/dashboard' 
            element={
            <ProtectedRoute allowedRoles={[2]}>
                <AdminRoutes />
            </ProtectedRoute>
            } 
        />


        <Route 
            path='user/dashboard' 
            element={
            <ProtectedRoute allowedRoles={[1]}>
                <UserRoutes />
            </ProtectedRoute>
            } 
        />
        {/* <Route path='/*' element={<LoginPage />} /> */}
        <Route path='/*' element={<Navigate to={'/'} />} />
    </Routes>
    
  )
}
