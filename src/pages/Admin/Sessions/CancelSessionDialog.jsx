import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import { countLabel } from '../../../utils/text.js'

function CancelSessionDialog({ open, bookedCount, saving, onKeep, onConfirm }) {
  let message = 'Nobody has booked this session yet.'
  if (bookedCount > 0) {
    const verb = bookedCount === 1 ? ' is' : ' are'
    message = countLabel(bookedCount, 'member') + verb + ' booked. Their bookings stay in the history.'
  }

  return (
    <Dialog open={open} onClose={saving ? undefined : onKeep} aria-labelledby="cancel-session-title">
      <DialogTitle id="cancel-session-title">Cancel session?</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onKeep} disabled={saving}>Keep session</Button>
        <Button color="error" variant="contained" onClick={onConfirm} disabled={saving}>
          Cancel session
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default CancelSessionDialog
