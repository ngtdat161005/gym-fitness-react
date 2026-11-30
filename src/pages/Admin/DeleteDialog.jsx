import { useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import { apiFetch } from '../../api.js'

// Shared by Classes and Trainers. "blockedMessage" is shown when the server answers 409,
// which means the database still has sessions that use this item.
function DeleteDialog({ item, endpoint, blockedMessage, onClose, onDeleted }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [blocked, setBlocked] = useState(false)

  async function deleteItem() {
    if (saving || blocked) return
    setSaving(true)
    setError('')
    try {
      await apiFetch(endpoint, { method: 'POST', body: { id: item.id } })
      onDeleted()
    } catch (error) {
      if (error.status === 409) {
        setBlocked(true)
        setError(blockedMessage)
      } else {
        setError(error.message)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="xs" aria-labelledby="delete-title">
      <DialogTitle id="delete-title">Delete {item.name}?</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {!blocked && <DialogContentText>This can&apos;t be undone.</DialogContentText>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>{blocked ? 'Close' : 'Cancel'}</Button>
        {!blocked && (
          <Button color="error" variant="contained" onClick={deleteItem} disabled={saving}>
            {saving ? 'Deleting...' : 'Delete'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default DeleteDialog
