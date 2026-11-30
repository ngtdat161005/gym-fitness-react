import { useContext, useState } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import AuthContext from '../../context/AuthContext.js'
import { isValidPhone } from '../../utils/validation.js'

function PersonalInformation({ profile }) {
  const { updateProfile } = useContext(AuthContext)
  const [saved, setSaved] = useState({ fullName: profile.fullName, phone: profile.phone || '' })
  const [values, setValues] = useState(saved)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const changed = values.fullName !== saved.fullName || values.phone !== saved.phone
  const phoneError = !isValidPhone(values.phone.trim())

  function resetForm() {
    setValues(saved)
    setError('')
    setSuccess('')
  }

  async function saveProfile(event) {
    event.preventDefault()
    if (submitting || !changed) return
    if (!isValidPhone(values.phone.trim())) {
      return
    }
    setSubmitting(true)
    setError('')
    setSuccess('')
    try {
      const data = await updateProfile(values.fullName.trim(), values.phone.trim())
      const updated = { fullName: data.fullName, phone: data.phone || '' }
      setSaved(updated)
      setValues(updated)
      setSuccess(data.message)
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2 }}>
      <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold' }}>Personal information</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Keep your name and contact number up to date.
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Box component="form" onSubmit={saveProfile}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <TextField id="profile-name" name="fullName" label="Full name" required fullWidth
            autoComplete="name" value={values.fullName} disabled={submitting}
            inputProps={{ maxLength: 100 }}
            onChange={(event) => setValues({ ...values, fullName: event.target.value })} />
          <TextField id="profile-phone" name="phone" label="Phone" type="tel" fullWidth autoComplete="tel"
            value={values.phone} disabled={submitting}
            error={phoneError}
            helperText={phoneError ? 'Enter 10 digits, starting with 0.' : '10 digits, starting with 0'}
            inputProps={{ maxLength: 10, inputMode: 'numeric' }}
            onChange={(event) => setValues({ ...values, phone: event.target.value })} />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
          <Button type="button" onClick={resetForm} disabled={submitting || !changed}>Reset</Button>
          <Button type="submit" variant="contained" disabled={submitting || !changed}>
            {submitting ? 'Saving...' : 'Save changes'}
          </Button>
        </Box>
      </Box>
    </Paper>
  )
}

export default PersonalInformation
