import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Link from '@mui/material/Link'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import { Link as RouterLink } from 'react-router-dom'
import { getFacilityName } from '../../data/facilities.js'

function BookingCard({ booking, history, cancelHours, onCancel }) {
  const category = booking.category.toLowerCase()
  let categoryColor = 'cardio'
  if (category === 'yoga' || category === 'strength') {
    categoryColor = category
  }
  let statusLabel = 'Past'
  if (booking.sessionCancelled) {
    statusLabel = 'Cancelled by the gym'
  } else if (booking.status === 'cancelled') {
    statusLabel = 'Cancelled by you'
  }
  let relativeDate = 'In ' + booking.daysUntil + ' days'
  if (booking.daysUntil === 0) relativeDate = 'Today'
  if (booking.daysUntil === 1) relativeDate = 'Tomorrow'

  return (
    <Paper variant="outlined" component="article" sx={{
      overflow: 'hidden', borderRadius: 2, borderColor: 'schedule.' + categoryColor + 'Accent'
    }}>
      <Box sx={{
        px: 2, py: 1, display: 'flex', justifyContent: 'space-between', gap: 2,
        backgroundColor: 'schedule.' + categoryColor + 'Bg', color: 'schedule.' + categoryColor + 'Text'
      }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{booking.startTime} – {booking.endTime}</Typography>
        {!history && <Typography variant="body2">{relativeDate}</Typography>}
      </Box>
      <Box sx={{ p: 2, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, gap: 2 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography component="h3" variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
            <Link component={RouterLink} to={'/classes/' + booking.classId} color="inherit" underline="hover">{booking.className}</Link>
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
            <PersonOutlineIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">{booking.trainerName}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <LocationOnOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">{getFacilityName(booking.facility)}</Typography>
          </Box>
        </Box>
        {history ? (
          <Chip label={statusLabel} size="small" variant="outlined" sx={{ alignSelf: { xs: 'flex-start', sm: 'center' }, maxWidth: '100%' }} />
        ) : booking.canCancel ? (
          <Button variant="outlined" color="error" onClick={() => onCancel(booking)} sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}>
            Cancel booking
          </Button>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 210 }}>
            Cancellation closes {cancelHours} hours before start.
          </Typography>
        )}
      </Box>
    </Paper>
  )
}

export default BookingCard
