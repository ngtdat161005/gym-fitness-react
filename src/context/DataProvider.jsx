import { useEffect, useState } from 'react'
import DataContext from './DataContext.js'
import { apiFetch } from '../api.js'

function DataProvider({ children }) {
  const [plans, setPlans] = useState([])
  const [classes, setClasses] = useState([])
  const [trainers, setTrainers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    async function loadData() {
      try {
        const [plans, classes, trainers] = await Promise.all([
          apiFetch('public/plans.php', { signal: controller.signal }),
          apiFetch('public/classes.php', { signal: controller.signal }),
          apiFetch('public/trainers.php', { signal: controller.signal })
        ])
        if (!Array.isArray(plans) || !Array.isArray(classes) || !Array.isArray(trainers)) {
          throw new Error('The server returned an invalid data list.')
        }
        if (!controller.signal.aborted) {
          setPlans(plans)
          setClasses(classes)
          setTrainers(trainers)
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

    loadData()
    return () => controller.abort()
  }, [revision])

  function reload() {
    setRevision((current) => current + 1)
  }

  return (
    <DataContext.Provider value={{ plans, classes, trainers, loading, error, reload }}>
      {children}
    </DataContext.Provider>
  )
}

export default DataProvider
