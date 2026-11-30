import { useContext, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import TextField from '@mui/material/TextField'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import ScheduleContext from '../../../context/ScheduleContext.js'
import { getFacilityName } from '../../../data/facilities.js'
import { displayDate } from '../Members/memberDates.js'
import BookingRow from './BookingRow.jsx'

const statusFilters = [
  { value: '', label: 'All' },
  { value: 'booked', label: 'Booked' },
  { value: 'cancelled', label: 'Cancelled' }
]

const columns = ['Session', 'Class', 'Trainer', 'Location', 'Member', 'Status', 'Updated']

function Bookings() {
  // ?sessionId=5 comes from the "View bookings" button in the session dialog
  const [params, setParams] = useSearchParams()
  const sessionId = params.get('sessionId') || ''
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  const { sessions } = useContext(ScheduleContext)

  // status and sessionId are filtered by the server, the search box is filtered here
  const query = new URLSearchParams()
  if (status) query.set('status', status)
  if (sessionId) query.set('sessionId', sessionId)
  const list = useMemberRequest('admin/bookings.php?' + query.toString())

  const keyword = search.trim().toLowerCase()
  const rows = (list.data || []).filter((booking) => {
    return (booking.memberName + ' ' + booking.className).toLowerCase().includes(keyword)
  })

  const selected = sessions.find((session) => session.id === Number(sessionId))
  let sessionLabel = 'Session #' + sessionId
  if (selected) {
    sessionLabel = 'Session: ' + selected.className + ' · ' + displayDate(selected.date) + ' ' +
      selected.startTime + ' · ' + selected.trainerName + ' · ' + getFacilityName(selected.facility)
  }

  function clearSession() {
    setParams({ tab: 'bookings' })
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
        {statusFilters.map((filter) => (
          <Chip
            key={filter.value}
            label={filter.label}
            clickable
            aria-pressed={status === filter.value}
            color={status === filter.value ? 'primary' : 'default'}
            variant={status === filter.value ? 'filled' : 'outlined'}
            onClick={() => setStatus(filter.value)}
          />
        ))}
        <TextField label="Search member or class" size="small" value={search}
          onChange={(event) => setSearch(event.target.value)} sx={{ ml: { sm: 'auto' }, minWidth: 220 }} />
      </Box>

      {sessionId && (
        <Alert severity="info" sx={{ mb: 2 }} action={<Button color="inherit" onClick={clearSession}>Clear</Button>}>
          {sessionLabel}
        </Alert>
      )}

      <DataStatus loading={list.loading} error={list.error} onRetry={list.reload}
        empty={Boolean(list.data) && rows.length === 0} emptyMessage="No bookings found." />

      <TableContainer>
        <Table aria-label="Bookings" sx={{ minWidth: 1000 }}>
          <TableHead>
            <TableRow>
              {columns.map((label) => <TableCell key={label}>{label}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((booking) => <BookingRow key={booking.id} booking={booking} />)}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default Bookings
