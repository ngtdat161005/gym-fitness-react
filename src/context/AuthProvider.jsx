import { useEffect, useState } from 'react'
import AuthContext from './AuthContext.js'
import { apiFetch } from '../api.js'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadSession() {
      try {
        const data = await apiFetch('auth/me.php', {
          signal: controller.signal
        })
        if (!controller.signal.aborted) {
          setUser(data.user)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSession()

    return () => controller.abort()
  }, [])

  async function login(email, password) {
    const data = await apiFetch('auth/login.php', {
      method: 'POST',
      body: { email, password }
    })
    setUser(data.user)
    setError('')
    return data.user
  }

  async function register(fullName, email, password, phone = '') {
    return apiFetch('auth/register.php', {
      method: 'POST',
      body: { fullName, email, password, phone }
    })
  }

  async function updateProfile(fullName, phone) {
    const accountId = user.id
    const data = await apiFetch('member/profile.php', {
      method: 'POST', body: { fullName, phone }
    })
    setUser((current) => {
      if (!current || current.id !== accountId) return current
      return { ...current, name: data.fullName }
    })
    return data
  }

  async function logout() {
    await apiFetch('auth/logout.php', { method: 'POST' })
    setUser(null)
    setError('')
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
