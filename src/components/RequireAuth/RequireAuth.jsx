import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import AuthContext from '../../context/AuthContext.js'

function RequireAuth({ role }) {
  const { user, loading, error } = useContext(AuthContext)
  const location = useLocation()

  if (loading) {
    return (
      <Box role="status" aria-label="Checking your session" sx={{ p: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">Unable to check your session. {error}</Alert>
        <Button onClick={() => window.location.reload()} sx={{ mt: 2 }}>
          Try again
        </Button>
      </Box>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default RequireAuth
