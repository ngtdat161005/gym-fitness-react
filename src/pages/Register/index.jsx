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
import { isValidPhone } from '../../utils/validation.js'

function Register() {
  usePageMeta(pageMeta.register.title, pageMeta.register.description)
  const { register, loading } = useContext(AuthContext)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const phoneError = !isValidPhone(phoneNumber.trim())
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting || loading) {
      return
    }

    const form = event.currentTarget
    const password = form.elements.password
    const confirmPassword = form.elements.confirm_password

    confirmPassword.setCustomValidity('')

    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match.')
      confirmPassword.reportValidity()
      return
    }

    const fullName = form.elements.full_name.value.trim()
    const email = form.elements.email.value.trim()
    const phone = form.elements.phone.value.trim()
    setPhoneNumber(phone)
    if (!isValidPhone(phone)) {
      return
    }
    setSubmitting(true)
    setError('')

    try {
      await register(fullName, email, password.value, phone)
      navigate('/login', {
        replace: true,
        state: { registered: true, email, from: location.state?.from }
      })
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  function clearPasswordError(event) {
    const form = event.currentTarget.form
    form.elements.confirm_password.setCustomValidity('')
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
          Register
        </Typography>

        <Typography
          sx={{
            color: 'text.secondary',
            mb: 4
          }}
        >
          Create an account to manage your membership and bookings.
        </Typography>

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
            label="Full name"
            name="full_name"
            autoComplete="name"
            inputProps={{ maxLength: 100 }}
            required
            fullWidth
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            inputProps={{ maxLength: 150 }}
            required
            fullWidth
          />

          <TextField
            label="Phone number"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            error={phoneError}
            helperText={phoneError ? 'Enter 10 digits, starting with 0.' : '10 digits, starting with 0'}
            inputProps={{ maxLength: 10, inputMode: 'numeric' }}
            fullWidth
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            inputProps={{ minLength: 8 }}
            onChange={clearPasswordError}
            required
            fullWidth
          />

          <TextField
            label="Confirm password"
            name="confirm_password"
            type="password"
            autoComplete="new-password"
            inputProps={{ minLength: 8 }}
            onChange={clearPasswordError}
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
            {submitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </Box>

        <Typography
          sx={{
            mt: 3,
            textAlign: 'center'
          }}
        >
          Already have an account?{' '}
          <Link
            component={RouterLink}
            to="/login"
            state={{ from: location.state?.from }}
            underline="hover"
          >
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}

export default Register