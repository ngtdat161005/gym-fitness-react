import { useContext, useId, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import useMediaQuery from '@mui/material/useMediaQuery'
import MobileScheduleList from './MobileScheduleList.jsx'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Alert from '@mui/material/Alert'
import DataStatus from '../DataStatus/DataStatus.jsx'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import DataContext from '../../context/DataContext.js'
import { addDays, getWeekStart } from '../../utils/scheduleDates.js'
import {
  schedulePeriods,
  pixelsPerHour,
  timeToMinutes,
  minutesToTime,
  getSessionPeriod,
  getSessionLayout
} from '../../utils/schedulePeriods.js'
import ScheduleSession from './ScheduleSession.jsx'
import SessionDatesDialog from './SessionDatesDialog.jsx'
import { formatDate } from '../../utils/scheduleDates.js'
import { groupMonthlySessions, getWeekday, getMonthLabel } from '../../utils/monthlySchedule.js'

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function PublicWeeklySchedule({ sessions, classId = null, admin = false, onSelect, onAdd, initialDate, initialPeriodId, selectedSessionId, month: publicMonth, onMonthChange, category: publicCategory, onCategoryChange, loading = false, error = '', onRetry }) {
  const { classes, trainers } = useContext(DataContext)
  const calendarId = useId()
  const mobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))
  const showMobileList = mobile && !admin
  const [localMonth, setLocalMonth] = useState(() => (initialDate || formatDate(new Date())).slice(0, 7))
  const [selectedGroup, setSelectedGroup] = useState(null)
  const month = publicMonth || localMonth
  const setMonth = onMonthChange || setLocalMonth
  const months = []
  for (let offset = -6; offset <= 12; offset += 1) {
    const date = new Date(month + '-01T12:00:00')
    date.setMonth(date.getMonth() + offset)
    months.push(formatDate(date).slice(0, 7))
  }
  const monthlySessions = groupMonthlySessions(sessions, month)
  const [weekStart, setWeekStart] = useState(() => getWeekStart(initialDate))
  const [localCategory, setLocalCategory] = useState('all')
  const category = publicCategory || localCategory
  const setCategory = onCategoryChange || setLocalCategory
  const [trainerId, setTrainerId] = useState('')
  const [chosenPeriodId, setPeriodId] = useState(initialPeriodId || '')
  const selectedSession = sessions.find((session) => session.id === selectedSessionId)
  let periodId = chosenPeriodId
  if (!periodId) {
    periodId = 'morning'
    if (selectedSession) {
      periodId = getSessionPeriod(selectedSession.startTime, selectedSession.endTime)?.id || 'morning'
    }
  }

  const period = schedulePeriods.find((item) => item.id === periodId)
  const categories = [...new Set(classes.map((fitnessClass) => fitnessClass.category))]
  const dates = weekdays.map((day, index) => addDays(weekStart, index))
  const height = (period.end - period.start) * pixelsPerHour / 60
  const hours = []
  for (let minute = period.start; minute <= period.end; minute += 60) {
    hours.push(minute)
  }

  const calendarSessions = admin ? sessions : monthlySessions
  const visibleSessions = calendarSessions.filter((session) => {
    const fitnessClass = classes.find((item) => item.id === session.classId)
    if (!fitnessClass) return false
    if (admin && !dates.includes(session.date)) return false
    if (!admin && session.status !== 'scheduled') return false
    if (classId !== null && session.classId !== classId) return false
    if (category !== 'all' && fitnessClass.category !== category) return false
    if (admin && trainerId && session.trainerId !== Number(trainerId)) return false
    return getSessionPeriod(session.startTime, session.endTime)?.id === periodId
  })

  return (
    <Box>
      {admin && <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 3 }}>
        <Button variant="outlined" onClick={() => setWeekStart(addDays(weekStart, -7))}>
          Previous Week
        </Button>
        <Button variant="outlined" onClick={() => setWeekStart(getWeekStart())}>
          This Week
        </Button>
        <Button variant="outlined" onClick={() => setWeekStart(addDays(weekStart, 7))}>
          Next Week
        </Button>
        <Typography component="p" sx={{ fontWeight: 'bold' }} aria-live="polite">
          {weekStart} – {addDays(weekStart, 6)}
        </Typography>
      </Box>}

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 2, borderColor: 'schedule.line', backgroundColor: 'schedule.surface' }}>
        {!admin && <Box sx={{ mb: 3 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 1 }}>Monthly timetable</Typography>
          <Typography sx={{ color: 'schedule.muted' }}>A weekly pattern for {getMonthLabel(month)}. Select a class, then choose your date.</Typography>
        </Box>}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
          {admin && (
            <Button variant="contained" onClick={() => onAdd(weekStart, minutesToTime(period.start))}>
            Add Session
            </Button>
          )}
          {admin && <TextField
            label="Week containing"
            type="date"
            size="small"
            value={weekStart}
            InputLabelProps={{ shrink: true }}
            onChange={(event) => {
              if (event.target.value) setWeekStart(getWeekStart(event.target.value))
            }}
          />}
          {!admin && <TextField select label="Month" size="small" value={month}
            onChange={(event) => {
              setSelectedGroup(null)
              setMonth(event.target.value)
            }} sx={{ minWidth: 210 }}>
            {months.map((value) => <MenuItem key={value} value={value}>{getMonthLabel(value)}</MenuItem>)}
          </TextField>}
          {classId === null && (
            <TextField select label="Category" size="small" value={category}
              onChange={(event) => {
                setSelectedGroup(null)
                setCategory(event.target.value)
              }} sx={{ minWidth: 180 }}>
              <MenuItem value="all">All categories</MenuItem>
              {categories.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
            </TextField>
          )}
          {admin && <TextField select label="Trainer" size="small" value={trainerId}
            onChange={(event) => setTrainerId(event.target.value)} sx={{ minWidth: 180 }}>
            <MenuItem value="">All trainers</MenuItem>
            {trainers.map((trainer) => <MenuItem key={trainer.id} value={trainer.id}>{trainer.name}</MenuItem>)}
          </TextField>}
        </Box>

        <Tabs
          value={periodId}
          onChange={(event, value) => setPeriodId(value)}
          variant="fullWidth"
          aria-label="Time of day"
          sx={{
            mb: 2, p: 0.5, borderRadius: 2, backgroundColor: 'schedule.board',
            '& .MuiTabs-indicator': { display: 'none' },
            '& .MuiTab-root': { color: 'schedule.muted', borderRadius: 1, minHeight: 64 },
            '& .MuiTab-root.Mui-selected': { backgroundColor: 'primary.main', color: 'primary.contrastText' },
            '& .MuiTab-root.Mui-focusVisible': { outline: '2px solid', outlineColor: 'text.primary' }
          }}
        >
          {schedulePeriods.map((item) => (
            <Tab
              key={item.id}
              value={item.id}
              id={calendarId + '-tab-' + item.id}
              aria-controls={calendarId + '-panel'}
              sx={{ minWidth: 0, textTransform: 'none', px: 1 }}
              label={
                <span>
                  {item.label}<br />
                  <Typography component="span" variant="caption">
                    {minutesToTime(item.start)}–{minutesToTime(item.end)}
                  </Typography>
                </span>
              }
            />
          ))}
        </Tabs>

        <Box
          role="tabpanel"
          id={calendarId + '-panel'}
          aria-labelledby={calendarId + '-tab-' + periodId}
        >
          <DataStatus loading={loading} error={error} onRetry={onRetry} />
          {!loading && !error && visibleSessions.length === 0 && (
            <Alert severity="info" sx={{ mb: 2 }}>
            No sessions match this period and filters.
            </Alert>
          )}

          {!loading && !error && showMobileList && visibleSessions.length > 0 && (
            <MobileScheduleList sessions={visibleSessions} weekdays={weekdays}
              selectedSessionId={selectedSessionId} onSelect={setSelectedGroup} />
          )}
          {!loading && !error && !showMobileList && <TableContainer
            component={Paper}
            variant="outlined"
            tabIndex={0}
            aria-label="Scrollable class timetable"
            sx={{ overflowX: 'auto', backgroundColor: 'schedule.board', borderColor: 'schedule.line' }}
          >
            <Table size="small" aria-label="Weekly class schedule" sx={{ minWidth: 1120, tableLayout: 'fixed' }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 76, position: 'sticky', left: 0, zIndex: 2, backgroundColor: 'schedule.surface' }}>Time</TableCell>
                  {dates.map((date, index) => (
                    <TableCell key={date} align="center" scope="col" sx={{ backgroundColor: 'schedule.surface' }}>
                      <Typography sx={{ fontWeight: 'bold', fontSize: 14 }}>{weekdays[index]}</Typography>
                      {admin && <Typography variant="caption" color="text.secondary">{date.slice(5)}</Typography>}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row" sx={{ verticalAlign: 'top', p: 0, position: 'sticky', left: 0, zIndex: 2, backgroundColor: 'schedule.board' }}>
                    <Box sx={{ position: 'relative', height: height + 16 }}>
                      {hours.map((minute) => (
                        <Typography
                          key={minute}
                          variant="caption"
                          data-time={minutesToTime(minute)}
                          sx={{
                            position: 'absolute',
                            top: (minute - period.start) * pixelsPerHour / 60,
                            left: 8,
                            transform: minute === period.start ? 'none' : 'translateY(-50%)'
                          }}
                        >
                          {minutesToTime(minute)}
                        </Typography>
                      ))}
                    </Box>
                  </TableCell>
                  {dates.map((date) => {
                    const daySessions = visibleSessions.filter((session) => {
                      if (admin) return session.date === date
                      return session.weekday === getWeekday(date)
                    })
                    const positions = getSessionLayout(daySessions, period)
                    return (
                      <TableCell key={date} sx={{ verticalAlign: 'top', p: 0, borderLeft: '1px solid', borderLeftColor: 'schedule.line' }}>
                        <Box data-schedule-date={date} sx={{ position: 'relative', height: height + 16 }}>
                          {hours.map((minute) => (
                            <Box key={minute} sx={{
                              position: 'absolute',
                              top: (minute - period.start) * pixelsPerHour / 60,
                              left: 0,
                              right: 0,
                              borderTop: '1px solid',
                              borderColor: 'schedule.line'
                            }} />
                          ))}

                          {admin && hours.filter((minute) => minute + 120 <= period.end).map((minute) => {
                            const occupied = daySessions.some((session) => {
                              return timeToMinutes(session.startTime) < minute + 60 && timeToMinutes(session.endTime) > minute
                            })
                            if (occupied) return null
                            const time = minutesToTime(minute)
                            return (
                              <Button
                                key={minute}
                                size="small"
                                color="inherit"
                                aria-label={'Add session on ' + date + ' at ' + time}
                                onClick={() => onAdd(date, time, true)}
                                sx={{
                                  position: 'absolute',
                                  top: (minute - period.start) * pixelsPerHour / 60,
                                  height: pixelsPerHour,
                                  width: '100%'
                                }}
                              >
                              +
                              </Button>
                            )
                          })}

                          {positions.map((position) => (
                            <ScheduleSession
                              key={position.session.id}
                              position={position}
                              admin={admin}
                              selected={position.session.id === selectedSessionId || position.session.occurrences?.some((session) => session.id === selectedSessionId)}
                              onSelect={admin ? onSelect : setSelectedGroup}
                            />
                          ))}
                        </Box>
                      </TableCell>
                    )
                  })}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>}
        </Box>
        {!admin && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
          {categories.map((name) => <Box key={name} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'schedule.' + name.toLowerCase() + 'Accent' }} />
            <Typography variant="caption" sx={{ color: 'schedule.muted' }}>{name}</Typography>
          </Box>)}
          <Typography variant="caption" sx={{ color: 'schedule.muted' }}>Each session lasts 2 hours. {!showMobileList && 'Swipe sideways to see all days.'}</Typography>
        </Box>}
      </Paper>
      {selectedGroup && <SessionDatesDialog group={selectedGroup} onClose={() => setSelectedGroup(null)}
        onSelect={(session) => {
          setSelectedGroup(null)
          onSelect(session)
        }} />}
    </Box>
  )
}

export default PublicWeeklySchedule
