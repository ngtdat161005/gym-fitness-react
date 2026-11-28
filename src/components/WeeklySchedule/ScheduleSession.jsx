import { getFacilityName } from '../../data/facilities.js'
import { useContext } from 'react'
import ButtonBase from '@mui/material/ButtonBase'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import DataContext from '../../context/DataContext.js'

function ScheduleSession({ position, admin, selected, onSelect }) {
  const { classes, trainers } = useContext(DataContext)
  const { session, column, columns, top, height } = position
  const fitnessClass = classes.find((item) => item.id === session.classId)
  const trainer = trainers.find((item) => item.id === session.trainerId)
  if (!fitnessClass) return null
  const category = fitnessClass.category.toLowerCase()
  let details = fitnessClass.name + ' · ' + session.startTime + '–' + session.endTime + ' · ' + trainer?.name
  details += ' · ' + getFacilityName(session.facility)
  if (admin) details += ' · Capacity: ' + session.capacity + ' · ' + session.status

  return (
    <Tooltip title={details} arrow>
      <ButtonBase
        onClick={() => onSelect(session)}
        aria-label={fitnessClass.name + ', ' + (admin ? session.date : 'choose a date') + ', ' + session.startTime}
        data-session-id={session.id}
        sx={{
          position: 'absolute',
          top,
          height,
          left: 'calc(' + column * 100 / columns + '% + 3px)',
          width: 'calc(' + 100 / columns + '% - 6px)',
          display: 'block',
          textAlign: 'left',
          p: 1,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'schedule.' + category + 'Accent',
          borderLeft: '4px solid',
          borderLeftColor: 'schedule.' + category + 'Accent',
          borderRadius: 1,
          backgroundColor: 'schedule.' + category + 'Bg',
          color: 'schedule.' + category + 'Text',
          zIndex: 1,
          outline: selected ? '2px solid' : 'none',
          outlineColor: 'schedule.' + category + 'Text',
          '&:hover': {
            boxShadow: '0 3px 8px rgba(0, 0, 0, 0.2)',
            outline: '2px solid',
            outlineColor: 'schedule.' + category + 'Accent'
          },
          '&.Mui-focusVisible': {
            outline: '2px solid',
            outlineColor: 'schedule.' + category + 'Text'
          }
        }}
      >
        <Typography sx={{ fontWeight: 'bold', fontSize: 13, overflowWrap: 'anywhere' }}>
          {fitnessClass.name}
        </Typography>
        <Typography variant="caption" component="div">
          {session.startTime} – {session.endTime}
        </Typography>
        <Typography variant="caption" component="div" sx={{ color: 'inherit' }}>
          {trainer?.name}
        </Typography>
        <Typography variant="caption" component="div" sx={{ color: 'inherit' }}>
          {getFacilityName(session.facility)}
        </Typography>
        {admin && (
          <Typography variant="caption" component="div">
            Capacity: {session.capacity} · {session.status}
          </Typography>
        )}
      </ButtonBase>
    </Tooltip>
  )
}

export default ScheduleSession
