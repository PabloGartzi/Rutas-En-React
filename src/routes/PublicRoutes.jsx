import { Routes, Route, Navigate } from 'react-router'
import {HomePage} from "../pages/HomePage"
import {LoginPage} from "../pages/LoginPage"
import {RegisterPage} from "../pages/RegisterPage"
import { LayoutPublic } from '../pages/LayoutPublic'

export const PublicRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<LayoutPublic />}>
            <Route index element={<HomePage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/register' element={<RegisterPage />} />
            <Route path="/*" element={<Navigate to="/" />} />
        </Route>
    </Routes>
  )
}
