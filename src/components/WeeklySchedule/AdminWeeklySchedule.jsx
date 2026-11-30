import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import DataContext from '../../context/DataContext.js'
import DataStatus from '../DataStatus/DataStatus.jsx'
import { addDays, formatDate, getWeekStart } from '../../utils/scheduleDates.js'
import { minutesToTime } from '../../utils/schedulePeriods.js'
import AdminDayColumn from './AdminDayColumn.jsx'
import { DAY_HEIGHT, DAY_HOURS, minutesToPixels } from './adminGrid.js'

function toLocalDate(date, options) {
  return new Date(date + 'T12:00:00').toLocaleDateString('en-GB', options)
}

function AdminWeeklySchedule({ sessions, initialDate, onSelect, onAdd, loading, error, onRetry }) {
  const { classes, trainers } = useContext(DataContext)
  const [weekStart, setWeekStart] = useState(() => getWeekStart(initialDate))
  const [category, setCategory] = useState('all')
  const [trainerId, setTrainerId] = useState('')

  const today = formatDate(new Date())
  const dates = []
  for (let day = 0; day < 7; day++) {
    dates.push(addDays(weekStart, day))
  }
  const fullDate = { day: 'numeric', month: 'short', year: 'numeric' }
  const weekLabel = toLocalDate(dates[0], fullDate) + ' – ' + toLocalDate(dates[6], fullDate)
  const categories = [...new Set(classes.map((item) => item.category))]

  const visibleSessions = sessions.filter((session) => {
    const fitnessClass = classes.find((item) => item.id === session.classId)
    if (!fitnessClass || !dates.includes(session.date)) return false
    if (category !== 'all' && fitnessClass.category !== category) return false
    if (trainerId && session.trainerId !== Number(trainerId)) return false
    return true
  })

  function addFromToolbar() {
    const date = dates.includes(today) ? today : weekStart
    onAdd(date, '07:00')
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 1, sm: 2 }, borderColor: 'schedule.line' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
        <IconButton aria-label="Previous week" onClick={() => setWeekStart(addDays(weekStart, -7))}>
          <ChevronLeftIcon />
        </IconButton>
        <Button variant="outlined" onClick={() => setWeekStart(getWeekStart())}>Today</Button>
        <IconButton aria-label="Next week" onClick={() => setWeekStart(addDays(weekStart, 7))}>
          <ChevronRightIcon />
        </IconButton>
        <Typography aria-live="polite" sx={{ fontWeight: 'bold' }}>{weekLabel}</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <Button variant="contained" onClick={addFromToolbar}>Add session</Button>
        <TextField
          select
          size="small"
          label="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="all">All categories</MenuItem>
          {categories.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
        </TextField>
        <TextField
          select
          size="small"
          label="Trainer"
          value={trainerId}
          onChange={(event) => setTrainerId(event.target.value)}
          SelectProps={{ displayEmpty: true }}
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All trainers</MenuItem>
          {trainers.map((item) => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}
        </TextField>
      </Box>

      <DataStatus loading={loading} error={error} onRetry={onRetry} />

      {!loading && !error && (
        <TableContainer tabIndex={0} aria-label="Scrollable admin timetable" sx={{ overflowX: 'auto' }}>
          <Table size="small" aria-label="Admin weekly schedule" sx={{ minWidth: 1120, tableLayout: 'fixed' }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 65 }}>Time</TableCell>
                {dates.map((date) => (
                  <TableCell
                    key={date}
                    align="center"
                    sx={{ fontWeight: 'bold', bgcolor: date === today ? 'action.selected' : undefined }}
                  >
                    {toLocalDate(date, { weekday: 'short', day: 'numeric' })}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell
                  sx={{
                    p: 0,
                    verticalAlign: 'top',
                    position: 'sticky',
                    left: 0,
                    zIndex: 2,
                    bgcolor: 'background.paper'
                  }}
                >
                  <Box sx={{ position: 'relative', height: DAY_HEIGHT }}>
                    {DAY_HOURS.map((minute) => (
                      <Typography
                        key={minute}
                        variant="caption"
                        sx={{ position: 'absolute', top: minutesToPixels(minute), left: 4 }}
                      >
                        {minutesToTime(minute)}
                      </Typography>
                    ))}
                  </Box>
                </TableCell>
                {dates.map((date) => (
                  <AdminDayColumn
                    key={date}
                    date={date}
                    isToday={date === today}
                    sessions={visibleSessions.filter((session) => session.date === date)}
                    onAdd={onAdd}
                    onSelect={onSelect}
                  />
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  )
}

export default AdminWeeklySchedule
