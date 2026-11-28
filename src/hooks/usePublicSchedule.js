import { useEffect, useState } from 'react'
import { apiFetch } from '../api.js'
import { formatDate } from '../utils/scheduleDates.js'

function usePublicSchedule(classId = null, initialMonth = '') {
  const [month, setMonth] = useState(() => {
    if (/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(initialMonth)) {
      return initialMonth
    }
    return formatDate(new Date()).slice(0, 7)
  })
  const [category, setCategory] = useState('all')
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({ query: '', sessions: [], loading: true, error: '' })
  const parameters = new URLSearchParams({ month })
  if (category !== 'all') {
    parameters.set('category', category)
  }
  if (classId !== null) {
    parameters.set('classId', classId)
  }
  const query = parameters.toString()

  useEffect(() => {
    const controller = new AbortController()
    setResult({ query, sessions: [], loading: true, error: '' })

    async function loadSessions() {
      try {
        const sessions = await apiFetch('public/sessions.php?' + query, {
          signal: controller.signal
        })
        if (!Array.isArray(sessions)) {
          throw new Error('The server returned an invalid schedule.')
        }
        if (!controller.signal.aborted) {
          setResult({ query, sessions, loading: false, error: '' })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ query, sessions: [], loading: false, error: error.message })
        }
      }
    }

    loadSessions()
    return () => controller.abort()
  }, [query, revision])

  function reload() {
    setRevision((current) => current + 1)
  }

  const current = result.query === query
  return {
    month,
    setMonth,
    category,
    setCategory,
    sessions: current ? result.sessions : [],
    loading: !current || result.loading,
    error: current ? result.error : '',
    reload
  }
}

export default usePublicSchedule
