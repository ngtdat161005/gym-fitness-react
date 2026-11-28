import { useEffect, useState } from 'react'
import ScheduleContext from './ScheduleContext.js'
import { apiFetch } from '../api.js'

function ScheduleProvider({ children }) {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    async function loadSessions() {
      try {
        const data = await apiFetch('admin/sessions.php', { signal: controller.signal })
        if (!Array.isArray(data)) {
          throw new Error('The server returned an invalid schedule.')
        }
        if (!controller.signal.aborted) setSessions(data)
      } catch (error) {
        if (!controller.signal.aborted) setError(error.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadSessions()
    return () => controller.abort()
  }, [revision])

  function reload() {
    setRevision((current) => current + 1)
  }

  async function saveSession(values, repeatMonth = false) {
    const result = await apiFetch('admin/sessions.php', {
      method: 'POST',
      body: { ...values, repeatMonth }
    })
    reload()
    return result
  }

  return (
    <ScheduleContext.Provider value={{ sessions, loading, error, reload, saveSession }}>
      {children}
    </ScheduleContext.Provider>
  )
}

export default ScheduleProvider
