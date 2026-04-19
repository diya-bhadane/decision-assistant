// src/context/AuthContext.jsx
// ─────────────────────────────────────────────────────────────
// Provides current user and auth helpers to the entire app.
// ─────────────────────────────────────────────────────────────

import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../services/firebase'

const AuthContext = createContext(null)

/**
 * Wrap your app in <AuthProvider> to make auth state available everywhere.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)   // true until Firebase resolves

  // Subscribe to Firebase auth state changes once on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return unsubscribe  // cleanup on unmount
  }, [])

  /** Sign up a new user and optionally set a display name */
  const signup = async (email, password, displayName = '') => {
    const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) {
      await updateProfile(newUser, { displayName })
    }
    return newUser
  }

  /** Sign in an existing user */
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  /** Sign out the current user */
  const logout = () => signOut(auth)

  const value = { user, loading, signup, login, logout }

  return (
    <AuthContext.Provider value={value}>
      {/* Don't render children until auth state is resolved */}
      {!loading && children}
    </AuthContext.Provider>
  )
}

/**
 * Custom hook — use anywhere inside <AuthProvider>.
 * e.g.  const { user, login, logout } = useAuth()
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
