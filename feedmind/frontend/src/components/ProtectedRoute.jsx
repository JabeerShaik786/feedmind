import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getStoredRole } from '../auth/auth'

export default function ProtectedRoute({ allowedRoles = [] }) {
  const location = useLocation()
  const role = getStoredRole()

  if (!role || (allowedRoles.length > 0 && !allowedRoles.includes(role))) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

