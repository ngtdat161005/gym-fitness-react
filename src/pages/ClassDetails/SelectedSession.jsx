import { useContext, useEffect, useRef } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import AuthContext from '../../context/AuthContext.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import { getFacilityName } from '../../data/facilities.js'
import MemberBookingAction from './MemberBookingAction.jsx'

function SelectedSession({ session, className, trainerName }) {
  const { user, loading, error } = useContext(AuthContext)
  const location = useLocation()
  const selectedSessionRef = useRef(null)

  useEffect(() => {
    // Keep the booking action visible after choosing a date in the timetable.
    selectedSessionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [session.id])

  return (
    <Paper
      ref={selectedSessionRef}
      variant="outlined"
      sx={{
        p: 3,
        mb: 4,
        borderColor: 'schedule.line',
        backgroundColor: 'schedule.surface',
        scrollMarginTop: (theme) => theme.trello.appBarHeight
      }}
    >
      <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Your selected session</Typography>
      <Typography sx={{ mb: 1 }}>{new Date(session.date + 'T12:00:00').toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      })} · {session.startTime} – {session.endTime}</Typography>
      <Typography sx={{ mb: 2 }}>Trainer: {trainerName}</Typography>
      <Typography sx={{ mb: 2 }}>Location: {getFacilityName(session.facility)}</Typography>
      <Typography sx={{ color: 'text.secondary', mb: 3 }}>A Diamond or VIP membership valid on the session date is required to book group classes.</Typography>
      {loading || error ? (
        <DataStatus loading={loading} error={error} onRetry={() => window.location.reload()} />
      ) : !user ? (
        <Button component={RouterLink} to="/login" state={{ from: location }} variant="contained">Login to book</Button>
      ) : user.role === 'member' ? (
        <MemberBookingAction key={user.id + '-' + session.id} session={session} className={className} trainerName={trainerName} />
      ) : null}
    </Paper>
  )
}

export default SelectedSession
