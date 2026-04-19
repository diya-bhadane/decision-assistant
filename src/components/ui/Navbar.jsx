// src/components/ui/Navbar.jsx
// ─────────────────────────────────────────────────────────────
// Top navigation bar with user info and logout button.
// ─────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      navigate('/login')
    } catch (err) {
      console.error('Logout error:', err)
      setLoggingOut(false)
    }
  }

  // Derive initials for the avatar
  const name = user?.displayName || user?.email || 'U'
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-sm border-b border-ink-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="text-sage-600 text-xl">⚡</span>
          <span className="font-display font-bold text-ink-900 text-lg tracking-tight">
            DecideNow
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* User avatar */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center font-display font-semibold text-xs">
              {initials}
            </div>
            <span className="hidden sm:block text-sm text-ink-600 truncate max-w-[140px]">
              {user?.displayName || user?.email}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="text-xs font-display font-semibold text-ink-500 hover:text-rose-500
                       transition-colors duration-200 disabled:opacity-50"
          >
            {loggingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>
    </header>
  )
}
