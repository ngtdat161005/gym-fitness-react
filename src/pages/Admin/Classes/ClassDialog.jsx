import { useState } from 'react'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import { apiFetch } from '../../../api.js'

const emptyClass = { name: '', categoryId: '', description: '' }

// item = null: add a new class. item = a class: edit it (the request then contains its id).
function ClassDialog({ item, onClose, onSaved }) {
  const categories = useMemberRequest('public/categories.php')
  const [values, setValues] = useState(item || emptyClass)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const categoriesReady = Boolean(categories.data?.length)

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setError('')
    try {
      const body = { ...values, categoryId: Number(values.categoryId) }
      await apiFetch('admin/classes.php', { method: 'POST', body })
      onSaved()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="class-dialog-title">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle id="class-dialog-title">{item ? 'Edit class' : 'Add class'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <DataStatus loading={categories.loading} error={categories.error} onRetry={categories.reload} />
          <Box sx={{ display: 'grid', gap: 3, pt: 1 }}>
            <TextField label="Name" name="name" value={values.name} onChange={handleChange}
              required fullWidth disabled={saving} inputProps={{ maxLength: 100 }} />
            <TextField select label="Category" name="categoryId" value={values.categoryId} onChange={handleChange}
              required fullWidth disabled={saving || !categoriesReady}>
              {(categories.data || []).map((category) => (
                <MenuItem key={category.id} value={category.id}>{category.name}</MenuItem>
              ))}
            </TextField>
            <TextField label="Description" name="description" value={values.description} onChange={handleChange}
              required multiline minRows={4} fullWidth disabled={saving} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving || !categoriesReady}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}

export default ClassDialog
