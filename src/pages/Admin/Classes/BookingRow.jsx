import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import { getFacilityName } from '../../../data/facilities.js'
import { displayDate, displayDateTime } from '../Members/memberDates.js'

function BookingRow({ booking }) {
  const isBooked = booking.status === 'booked'

  return (
    <TableRow>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {displayDate(booking.date)}
        <br />
        {booking.startTime} – {booking.endTime}
      </TableCell>
      <TableCell>{booking.className}</TableCell>
      <TableCell>{booking.trainerName}</TableCell>
      <TableCell>{getFacilityName(booking.facility)}</TableCell>
      <TableCell>
        {booking.memberName}
        <Typography variant="body2" color="text.secondary">{booking.email}</Typography>
      </TableCell>
      <TableCell>
        <Chip size="small" label={isBooked ? 'Booked' : 'Cancelled'} color={isBooked ? 'success' : 'default'} />
        {booking.sessionCancelled && (
          <Box sx={{ mt: 1, fontSize: 12, color: 'error.light' }}>Session cancelled by the gym</Box>
        )}
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        Booked {displayDateTime(booking.bookedAt)}
        {!isBooked && (
          <Typography variant="body2" color="text.secondary">
            Cancelled {displayDateTime(booking.cancelledAt)}
          </Typography>
        )}
      </TableCell>
    </TableRow>
  )
}

export default BookingRow
