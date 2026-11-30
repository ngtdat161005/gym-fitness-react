import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Button from '@mui/material/Button'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Alert from '@mui/material/Alert'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import { Link as RouterLink } from 'react-router-dom'
import { apiFetch } from '../../api.js'
import useMemberRequest from '../../hooks/useMemberRequest.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import BookingCard from './BookingCard.jsx'

function MyBookings() {
  usePageMeta(pageMeta.myBookings.title, pageMeta.myBookings.description)
  const bookings = useMemberRequest('member/my-bookings.php')
  const [view, setView] = useState('upcoming')
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [cancelling, setCancelling] = useState(false)
  const [cancelError, setCancelError] = useState('')
  const [success, setSuccess] = useState('')
  const upcoming = bookings.data?.upcoming || []
  const history = bookings.data?.history || []
  const visibleBookings = view === 'upcoming' ? upcoming : history
  const dates = [...new Set(visibleBookings.map((booking) => booking.date))]

  function changeView(event, nextView) {
    if (nextView !== null) setView(nextView)
  }

  function openCancel(booking) {
    setSelectedBooking(booking)
    setCancelError('')
    setSuccess('')
  }

  function closeCancel() {
    if (!cancelling) setSelectedBooking(null)
  }

  async function cancelBooking() {
    if (cancelling || !selectedBooking) return
    setCancelling(true)
    setCancelError('')
    try {
      const result = await apiFetch('member/cancel.php', {
        method: 'POST', body: { sessionId: selectedBooking.sessionId }
      })
      setSelectedBooking(null)
      setSuccess(result.message)
      bookings.reload()
    } catch (error) {
      setCancelError(error.message)
      bookings.reload()
    } finally {
      setCancelling(false)
    }
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, py: 6 }}>
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
        <Typography color="text.primary" aria-current="page">My bookings</Typography>
      </Breadcrumbs>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 'bold', fontSize: { xs: '2rem', sm: '3rem' } }}>My bookings</Typography>
        <Button component={RouterLink} to="/classes" variant="contained">Browse schedule</Button>
      </Box>
      {success && <Alert severity="success" onClose={() => setSuccess('')} sx={{ mb: 2 }}>{success}</Alert>}
      <ToggleButtonGroup exclusive value={view} onChange={changeView} aria-label="Booking list" sx={{ mb: 3 }}>
        <ToggleButton value="upcoming" sx={{ textTransform: 'none' }}>Upcoming{bookings.data && ' (' + upcoming.length + ')'}</ToggleButton>
        <ToggleButton value="history" sx={{ textTransform: 'none' }}>History{bookings.data && ' (' + history.length + ')'}</ToggleButton>
      </ToggleButtonGroup>
      <DataStatus loading={bookings.loading} error={bookings.error} onRetry={bookings.reload}
        empty={Boolean(bookings.data) && visibleBookings.length === 0}
        emptyMessage={view === 'upcoming' ? 'You have no upcoming classes.' : 'You have no booking history.'} />
      {dates.map((date) => (
        <Box key={date} component="section" sx={{ mb: 3 }}>
          <Typography component="h2" variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.secondary', mb: 1 }}>
            {new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {visibleBookings.filter((booking) => booking.date === date).map((booking) => (
              <BookingCard key={booking.id} booking={booking} history={view === 'history'}
                cancelHours={bookings.data.cancelHours} onCancel={openCancel} />
            ))}
          </Box>
        </Box>
      ))}
      <Dialog open={Boolean(selectedBooking)} onClose={closeCancel} fullWidth maxWidth="xs"
        aria-labelledby="cancel-title" aria-describedby="cancel-description">
        <DialogTitle id="cancel-title">Cancel booking?</DialogTitle>
        <DialogContent>
          <DialogContentText id="cancel-description">
            {selectedBooking && 'Cancel ' + selectedBooking.className + ' on ' +
              new Date(selectedBooking.date + 'T12:00:00').toLocaleDateString('en-GB') + ' at ' + selectedBooking.startTime + '?'}
          </DialogContentText>
          {cancelError && <Alert severity="error" sx={{ mt: 2 }}>{cancelError}</Alert>}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeCancel} disabled={cancelling} sx={{ color: 'membership.accent' }}>Keep booking</Button>
          <Button onClick={cancelBooking} color="error" variant="contained" disabled={cancelling}>
            {cancelling ? 'Cancelling...' : 'Cancel booking'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default MyBookings
