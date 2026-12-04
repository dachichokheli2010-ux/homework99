import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as authApi from '@/api/auth'
import { clearToken, getToken, setToken } from '@/api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(getToken()))

  // only call when a token exists
  const loadUser = useCallback(async () => {
    try {
      setUser(await authApi.getCurrentUser())
    } catch {
      clearToken()
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (getToken()) loadUser()
    const onLogout = () => setUser(null)
    window.addEventListener('auth:logout', onLogout)
    return () => window.removeEventListener('auth:logout', onLogout)
  }, [loadUser])

  const signIn = async (credentials) => {
    const token = await authApi.signIn(credentials)
    setToken(token)
    await loadUser()
  }

  const signUp = (body) => authApi.signUp(body)

  const signOut = () => {
    clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
