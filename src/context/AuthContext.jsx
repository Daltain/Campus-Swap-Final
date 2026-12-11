import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('cs_token') || null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('cs_user')
    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {}
    }
    setLoading(false)
  }, [token])

  async function register({ name, email, password, studentId, department }) {
    const data = await authService.register({ name, email, password, studentId, department })
    setSession(data.data.user, data.data.token)
    return data
  }

  async function login({ email, password }) {
    const data = await authService.login({ email, password })
    setSession(data.data.user, data.data.token)
    return data
  }

  function setSession(userData, tokenValue) {
    localStorage.setItem('cs_token', tokenValue)
    localStorage.setItem('cs_user', JSON.stringify(userData))
    setToken(tokenValue)
    setUser(userData)
  }

  function logout() {
    localStorage.removeItem('cs_token')
    localStorage.removeItem('cs_user')
    setToken(null)
    setUser(null)
  }

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!token && !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
