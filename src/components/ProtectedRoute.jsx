import { Navigate } from 'react-router';
import { useCookies } from 'react-cookie';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const [cookies] = useCookies(['token', 'rol']);
  const rol = cookies.rol;
  // No hay token → me redirige al login
  if (!cookies.token) return <Navigate to="/login" replace />;
  // Rol no permitido → me redirige a home
  if (allowedRoles && allowedRoles.includes(Number(rol))) return children;
  
  return <Navigate to="/" replace />;
}
