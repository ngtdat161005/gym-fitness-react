import { getFacilityName } from '../../data/facilities.js'
import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import DataContext from '../../context/DataContext.js'
import { formatDate } from '../../utils/scheduleDates.js'

function SessionDatesDialog({ group, onClose, onSelect }) {
  const { classes, trainers } = useContext(DataContext)
  const [sessionId, setSessionId] = useState(null)
  const fitnessClass = classes.find((item) => item.id === group.classId)
  const trainer = trainers.find((item) => item.id === group.trainerId)
  const today = formatDate(new Date())
  const now = Date.now()
  const upcoming = group.occurrences.filter((session) => {
    return new Date(session.date + 'T' + session.startTime).getTime() > now
  })
  const selected = upcoming.find((session) => session.id === sessionId)

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { backgroundColor: 'schedule.surface', backgroundImage: 'none' } }} aria-labelledby="session-dates-title">
      <DialogTitle id="session-dates-title">Choose your session date</DialogTitle>
      <DialogContent>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>{fitnessClass.name}</Typography>
        <Typography sx={{ mb: 1 }}>{group.startTime} – {group.endTime} · 2 hours</Typography>
        <Typography sx={{ color: 'schedule.muted', mb: 3 }}>Trainer: {trainer?.name}</Typography>
        <Typography sx={{ color: 'schedule.muted', mb: 2 }}>Location: {getFacilityName(group.facility)}</Typography>
        <Typography sx={{ mb: 2 }}>Select one of the scheduled dates below.</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' }, gap: 1.5 }}>
          {group.occurrences.map((session) => {
            const availableDate = upcoming.some((item) => item.id === session.id)
            return (
              <Button key={session.id}
                variant={session.id === sessionId ? 'contained' : 'outlined'}
                color={session.id === sessionId ? 'primary' : 'inherit'}
                disabled={!availableDate}
                aria-pressed={session.id === sessionId}
                onClick={() => setSessionId(session.id)}
                sx={{ minHeight: 56, textTransform: 'none' }}>
                {new Date(session.date + 'T12:00:00').toLocaleDateString('en-GB', {
                  weekday: 'short', day: 'numeric', month: 'short'
                })}
                {session.date === today ? ' · Today' : ''}
              </Button>
            )
          })}
        </Box>
        {upcoming.length === 0 && <Alert severity="info" sx={{ mt: 2 }}>No upcoming dates for this time in the selected month.</Alert>}
        {selected && <Typography role="status" sx={{ mt: 3 }}>Selected: {selected.date} · {selected.startTime} – {selected.endTime}</Typography>}
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
        <Button color="inherit" onClick={onClose}>Cancel</Button>
        <Button variant="contained" disabled={!selected} onClick={() => onSelect(selected)}>View session</Button>
      </DialogActions>
    </Dialog>
  )
}

export default SessionDatesDialog
