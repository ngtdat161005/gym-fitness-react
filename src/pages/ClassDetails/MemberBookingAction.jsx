import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import useMemberRequest from '../../hooks/useMemberRequest.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import { apiFetch } from '../../api.js'
import { getFacilityName } from '../../data/facilities.js'

function MemberBookingAction({ session, className, trainerName }) {
  const status = useMemberRequest('member/booking-status.php?sessionId=' + session.id)
  const location = useLocation()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [needsLogin, setNeedsLogin] = useState(false)
  const booked = Boolean(success) || status.data?.booked

  function closeConfirm() {
    if (!submitting) setConfirmOpen(false)
  }

  async function bookClass() {
    if (submitting) return
    setSubmitting(true)
    setError('')

    try {
      const result = await apiFetch('member/book.php', {
        method: 'POST', body: { sessionId: session.id }
      })
      setSuccess(result.message)
      setConfirmOpen(false)
    } catch (error) {
      setError(error.message)
      setConfirmOpen(false)
      if (error.status === 401) {
        setNeedsLogin(true)
      } else {
        status.reload()
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (needsLogin) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        <Button component={RouterLink} to="/login" state={{ from: location }} variant="contained">Login to book</Button>
      </Box>
    )
  }

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {booked ? (
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Chip label="Booked" color="success" size="small" />
          <Button component={RouterLink} to="/my-bookings" variant="outlined"
            sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>My bookings</Button>
        </Box>
      ) : status.loading || status.error ? (
        <DataStatus loading={status.loading} error={status.error} onRetry={status.reload} />
      ) : status.data?.canBook ? (
        <Button variant="contained" onClick={() => { setError(''); setConfirmOpen(true) }}>Book class</Button>
      ) : (
        <Box>
          <Alert severity="info" sx={{ mb: 2 }}>{status.data?.message}</Alert>
          {status.data?.membershipRequired && (
            <Button component={RouterLink} to="/membership" variant="outlined"
              sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>View plans</Button>
          )}
        </Box>
      )}
      <Dialog open={confirmOpen} onClose={closeConfirm} fullWidth maxWidth="xs"
        aria-labelledby="book-class-title" aria-describedby="book-class-description">
        <DialogTitle id="book-class-title">Confirm booking</DialogTitle>
        <DialogContent>
          <DialogContentText id="book-class-description" sx={{ overflowWrap: 'anywhere' }}>
            {className}<br />
            {new Date(session.date + 'T12:00:00').toLocaleDateString('en-GB')} · {session.startTime} – {session.endTime}<br />
            Trainer: {trainerName}<br />
            Location: {getFacilityName(session.facility)}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button onClick={closeConfirm} disabled={submitting} sx={{ color: 'membership.accent' }}>Back</Button>
          <Button onClick={bookClass} variant="contained" disabled={submitting}>
            {submitting ? 'Booking...' : 'Confirm booking'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default MemberBookingAction
