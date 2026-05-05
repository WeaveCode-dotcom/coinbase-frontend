import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // On mount: verify existing session
  useEffect(() => {
    const verify = async () => {
      try {
        const { data } = await api.get('/auth/profile')
        setUser(data.data.user)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    verify()
  }, [])

  const register = async (name, email, password, accountType = 'personal') => {
    const { data } = await api.post('/auth/register', { name, email, password, accountType })
    if (data.token) localStorage.setItem('token', data.token)
    setUser(data.data.user)
    return data
  }

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    if (data.token) localStorage.setItem('token', data.token)
    setUser(data.data.user)
    return data
  }

  const logout = async () => {
    await api.post('/auth/logout')
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
