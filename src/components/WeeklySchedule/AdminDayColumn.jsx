import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import TableCell from '@mui/material/TableCell'
import { getSessionLayout, minutesToTime, timeToMinutes } from '../../utils/schedulePeriods.js'
import AdminSessionCard from './AdminSessionCard.jsx'
import {
  ALLOWED_START_MINUTES,
  DAY_END,
  DAY_HEIGHT,
  DAY_HOURS,
  DAY_START,
  HOUR_HEIGHT,
  minutesToPixels
} from './adminGrid.js'

// The "+" only appears when the mouse is over an empty hour (or it has keyboard focus)
const emptySlotSx = {
  position: 'absolute',
  height: HOUR_HEIGHT,
  width: '100%',
  '& .slot-plus': { opacity: 0 },
  '&:hover .slot-plus, &.Mui-focusVisible .slot-plus': { opacity: 1 },
  '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 }
}

function isHourTaken(sessions, minute) {
  return sessions.some((session) => {
    return timeToMinutes(session.startTime) < minute + 60 && timeToMinutes(session.endTime) > minute
  })
}

function AdminDayColumn({ date, isToday, sessions, onAdd, onSelect }) {
  const freeStartMinutes = ALLOWED_START_MINUTES.filter((minute) => !isHourTaken(sessions, minute))
  const layout = getSessionLayout(sessions, { start: DAY_START, end: DAY_END })

  return (
    <TableCell
      sx={{
        p: 0,
        verticalAlign: 'top',
        borderLeft: '1px solid',
        borderColor: 'schedule.line',
        bgcolor: isToday ? 'action.selected' : undefined
      }}
    >
      <Box data-schedule-date={date} sx={{ position: 'relative', height: DAY_HEIGHT }}>
        {DAY_HOURS.map((minute) => (
          <Box
            key={minute}
            sx={{
              position: 'absolute',
              top: minutesToPixels(minute),
              left: 0,
              right: 0,
              borderTop: '1px solid',
              borderColor: 'schedule.line'
            }}
          />
        ))}

        {freeStartMinutes.map((minute) => {
          const time = minutesToTime(minute)
          return (
            <ButtonBase
              key={minute}
              aria-label={'Add session on ' + date + ' at ' + time}
              onClick={() => onAdd(date, time, true)}
              sx={{ ...emptySlotSx, top: minutesToPixels(minute) }}
            >
              <Box component="span" className="slot-plus" aria-hidden="true">+</Box>
            </ButtonBase>
          )
        })}

        {layout.map((position) => (
          <AdminSessionCard
            key={position.session.id}
            session={position.session}
            column={position.column}
            columns={position.columns}
            onSelect={onSelect}
          />
        ))}
      </Box>
    </TableCell>
  )
}

export default AdminDayColumn
