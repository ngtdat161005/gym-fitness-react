import { useContext } from 'react'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import DataContext from '../../context/DataContext.js'
import { getFacilityName } from '../../data/facilities.js'
import { timeToMinutes } from '../../utils/schedulePeriods.js'
import { HOUR_HEIGHT, minutesToPixels } from './adminGrid.js'

function AdminSessionCard({ session, column, columns, onSelect }) {
  const { classes, trainers } = useContext(DataContext)
  const fitnessClass = classes.find((item) => item.id === session.classId)
  const trainer = trainers.find((item) => item.id === session.trainerId)
  if (!fitnessClass) return null

  const start = timeToMinutes(session.startTime)
  const end = timeToMinutes(session.endTime)
  const width = 100 / columns
  const isFull = session.bookedCount >= session.capacity
  const isCancelled = session.status === 'cancelled'
  const trainerName = trainer ? trainer.name : 'No trainer'
  const location = getFacilityName(session.facility)
  const seats = session.bookedCount + '/' + session.capacity
  const time = session.startTime + ' – ' + session.endTime
  const tooltip = [fitnessClass.name, time, trainerName, location, seats + ' booked'].join(' · ')

  return (
    <Tooltip title={tooltip} arrow>
      <ButtonBase
        data-session-id={session.id}
        aria-label={fitnessClass.name + ', ' + session.date + ', ' + session.startTime}
        onClick={() => onSelect(session)}
        sx={{
          position: 'absolute',
          top: minutesToPixels(start),
          height: (end - start) * HOUR_HEIGHT / 60,
          left: 'calc(' + column * width + '% + 3px)',
          width: 'calc(' + width + '% - 6px)',
          p: 0.75,
          display: 'block',
          textAlign: 'left',
          overflow: 'hidden',
          zIndex: 1,
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: 'schedule.line',
          borderLeft: '3px solid',
          borderLeftColor: 'schedule.' + fitnessClass.category.toLowerCase() + 'Accent',
          borderRadius: 1,
          opacity: isCancelled ? 0.5 : 1,
          textDecoration: isCancelled ? 'line-through' : 'none',
          '&:hover': { boxShadow: 3 },
          '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main' },
          '& .MuiTypography-root': {
            fontSize: 11,
            lineHeight: 1.3,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }
        }}
      >
        <Typography sx={{ fontWeight: 'bold' }}>{fitnessClass.name}</Typography>
        <Typography>{time}</Typography>
        <Typography>{trainerName}</Typography>
        <Typography>{location}</Typography>
        <Typography sx={{ fontWeight: 'bold', color: isFull ? 'error.light' : 'text.secondary' }}>
          {seats}
        </Typography>
      </ButtonBase>
    </Tooltip>
  )
}

export default AdminSessionCard
