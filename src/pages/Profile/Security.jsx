import { useState } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import { apiFetch } from '../../api.js'

function PasswordForm({ onCancel, onSuccess }) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function changePassword(event) {
    event.preventDefault()
    if (submitting) return
    const form = event.currentTarget
    const currentPassword = form.elements.currentPassword.value
    const newPassword = form.elements.newPassword.value
    const confirmation = form.elements.confirmPassword.value
    setError('')
    if (newPassword !== confirmation) {
      setError('The new passwords do not match.')
      return
    }
    setSubmitting(true)
    try {
      const data = await apiFetch('member/change-password.php', {
        method: 'POST', body: { currentPassword, newPassword }
      })
      form.reset()
      onSuccess(data.message)
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box component="form" onSubmit={changePassword} sx={{ mt: 2, p: 2, backgroundColor: 'background.default', borderRadius: 1 }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TextField id="current-password" name="currentPassword" label="Current password" type="password"
        autoComplete="current-password" required fullWidth disabled={submitting} sx={{ mb: 2 }} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        <TextField id="new-password" name="newPassword" label="New password" type="password"
          autoComplete="new-password" required fullWidth disabled={submitting}
          helperText="At least 8 characters" inputProps={{ minLength: 8, maxLength: 72 }} />
        <TextField id="confirm-password" name="confirmPassword" label="Confirm new password" type="password"
          autoComplete="new-password" required fullWidth disabled={submitting} inputProps={{ minLength: 8, maxLength: 72 }} />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
        <Button type="button" onClick={onCancel} disabled={submitting}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={submitting}>{submitting ? 'Updating...' : 'Update password'}</Button>
      </Box>
    </Box>
  )
}

function Security() {
  const [open, setOpen] = useState(false)
  const [success, setSuccess] = useState('')

  function openForm() {
    setSuccess('')
    setOpen(true)
  }

  function passwordUpdated(message) {
    setSuccess(message)
    setOpen(false)
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2 }}>
      <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Security</Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography color="text.secondary">Password</Typography>
        <Typography sx={{ flex: 1, letterSpacing: 2 }}>••••••••</Typography>
        {!open && <Button variant="outlined" onClick={openForm} aria-expanded={open} aria-controls="password-form">Change</Button>}
      </Box>
      {open && <Box id="password-form"><PasswordForm onCancel={() => setOpen(false)} onSuccess={passwordUpdated} /></Box>}
    </Paper>
  )
}

export default Security
