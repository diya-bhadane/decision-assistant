// src/App.jsx
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { TaskProvider } from './context/TaskContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingSpinner from './components/ui/LoadingSpinner'

// Lazy-load pages for code splitting (React.lazy + Suspense)
const Login     = lazy(() => import('./pages/Login'))
const Signup    = lazy(() => import('./pages/Signup'))
const Dashboard = lazy(() => import('./pages/Dashboard'))

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TaskProvider>
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-ink-50">
                <LoadingSpinner message="Loading DecideNow…" />
              </div>
            }
          >
            <Routes>
              <Route path="/login"    element={<Login />} />
              <Route path="/signup"   element={<Signup />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              {/* Redirect root → dashboard (ProtectedRoute will send to /login if needed) */}
              <Route path="/"  element={<Navigate to="/dashboard" replace />} />
              <Route path="*"  element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
