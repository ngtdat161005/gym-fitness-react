import { useContext, useEffect, useState } from 'react'
import AuthContext from '../context/AuthContext.js'
import { apiFetch } from '../api.js'

function useMemberRequest(path, { keepPreviousData = false } = {}) {
  const { user } = useContext(AuthContext)
  const userId = user.id
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({ data: null, loading: true, error: '' })

  useEffect(() => {
    const controller = new AbortController()
    setResult((current) => ({ data: keepPreviousData ? current.data : null, loading: true, error: '' }))

    async function loadData() {
      try {
        const data = await apiFetch(path, { signal: controller.signal })
        if (!controller.signal.aborted) {
          setResult({ data, loading: false, error: '' })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ data: null, loading: false, error: error.message })
        }
      }
    }

    loadData()
    return () => controller.abort()
  }, [path, userId, revision, keepPreviousData])

  function reload() {
    setRevision((current) => current + 1)
  }

  return { ...result, reload }
}

export default useMemberRequest
