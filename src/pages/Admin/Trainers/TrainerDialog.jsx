import { useState } from 'react'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import { apiFetch } from '../../../api.js'
import { getInitials } from '../../../utils/text.js'

const emptyTrainer = { name: '', specialty: '', biography: '', image: '' }

// item = null: add a new trainer. item = a trainer: edit it (the request then contains its id).
function TrainerDialog({ item, onClose, onSaved }) {
  const [values, setValues] = useState({ ...emptyTrainer, ...item, image: item?.image || '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  // The photo is a path inside public/, for example images/trainers/alex-nguyen.jpg
  const previewSrc = values.image ? import.meta.env.BASE_URL + values.image : undefined

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setError('')
    try {
      await apiFetch('admin/trainers.php', { method: 'POST', body: values })
      onSaved()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="trainer-dialog-title">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle id="trainer-dialog-title">{item ? 'Edit trainer' : 'Add trainer'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'grid', gap: 3, pt: 1 }}>
            <TextField label="Name" name="name" value={values.name} onChange={handleChange}
              required disabled={saving} inputProps={{ maxLength: 100 }} />
            <TextField label="Specialty" name="specialty" value={values.specialty} onChange={handleChange}
              required disabled={saving} inputProps={{ maxLength: 120 }} />
            <TextField label="Biography" name="biography" value={values.biography} onChange={handleChange}
              required multiline minRows={4} disabled={saving} />
            <TextField label="Image path" name="image" value={values.image} onChange={handleChange}
              disabled={saving} inputProps={{ maxLength: 255 }}
              helperText="For example images/trainers/alex-nguyen.jpg" />
            <Avatar src={previewSrc} alt={values.name} sx={{ width: 80, height: 80 }}>
              {getInitials(values.name)}
            </Avatar>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}

export default TrainerDialog
