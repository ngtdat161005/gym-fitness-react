import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import Alert from '@mui/material/Alert'
import AuthContext from '../../context/AuthContext.js'

function Login() {
  usePageMeta(pageMeta.login.title, pageMeta.login.description)
  const { login, loading } = useContext(AuthContext)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting || loading) {
      return
    }

    const form = event.currentTarget
    const email = form.elements.email.value.trim()
    const password = form.elements.password.value
    setSubmitting(true)
    setError('')

    try {
      const user = await login(email, password)
      const from = location.state?.from
      let destination = '/'

      if (user.role === 'admin') {
        destination = '/admin/classes'
      }

      if (from && from.pathname.startsWith('/') && !from.pathname.startsWith('//')) {
        if (!from.pathname.startsWith('/admin') || user.role === 'admin') {
          destination = from.pathname + from.search + from.hash
        }
      }

      navigate(destination, { replace: true })
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box
      sx={{
        maxWidth: 480,
        mx: 'auto',
        px: 2,
        py: 6
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          p: {
            xs: 3,
            sm: 4
          },
          borderRadius: 2
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          sx={{
            fontWeight: 'bold',
            mb: 1
          }}
        >
          Login
        </Typography>

        <Typography
          sx={{
            color: 'text.secondary',
            mb: 4
          }}
        >
          Sign in to manage your membership and bookings.
        </Typography>

        {location.state?.registered && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Account created successfully. Please log in.
          </Alert>
        )}
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
        >
          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="username"
            defaultValue={location.state?.email || ''}
            inputProps={{ maxLength: 150 }}
            required
            fullWidth
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            fullWidth
          />

          <Button
            type="submit"
            disabled={submitting || loading}
            variant="contained"
            size="large"
            fullWidth
          >
            {submitting ? 'Logging in...' : 'Login'}
          </Button>
        </Box>

        <Typography
          sx={{
            mt: 3,
            textAlign: 'center'
          }}
        >
          Don&apos;t have an account?{' '}
          <Link
            component={RouterLink}
            to="/register"
            state={{ from: location.state?.from }}
            underline="hover"
          >
            Register
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}

export default Login