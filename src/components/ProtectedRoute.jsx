// src/components/ProtectedRoute.jsx
// ─────────────────────────────────────────────────────────────
// Redirects unauthenticated users to /login.
// Wraps any route that requires authentication.
// ─────────────────────────────────────────────────────────────

import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    // Preserve the intended destination so we can redirect after login
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
