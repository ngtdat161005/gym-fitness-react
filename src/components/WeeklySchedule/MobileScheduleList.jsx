import { useContext } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import DataContext from '../../context/DataContext.js'
import { getFacilityName } from '../../data/facilities.js'

function MobileScheduleList({ sessions, weekdays, selectedSessionId, onSelect }) {
  const { classes, trainers } = useContext(DataContext)

  return (
    <Box component="ul" aria-label="Weekly class list"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
      {weekdays.map((weekday, index) => {
        const daySessions = sessions.filter((session) => session.weekday === index)
          .sort((first, second) => first.startTime.localeCompare(second.startTime))
        if (daySessions.length === 0) return null

        return (
          <Box component="li" key={weekday}>
            <Typography component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>{weekday}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {daySessions.map((session) => {
                const fitnessClass = classes.find((item) => item.id === session.classId)
                const trainer = trainers.find((item) => item.id === session.trainerId)
                if (!fitnessClass) return null
                const category = fitnessClass.category.toLowerCase()
                const selected = session.occurrences.some((item) => item.id === selectedSessionId)

                return (
                  <ButtonBase key={session.id} onClick={() => onSelect(session)}
                    aria-label={fitnessClass.name + ', choose a date, ' + session.startTime}
                    aria-pressed={selected} data-session-id={session.id}
                    sx={{
                      display: 'block', width: '100%', minWidth: 0, p: 2,
                      textAlign: 'left', overflowWrap: 'anywhere', borderRadius: 1,
                      border: '1px solid', borderColor: 'schedule.' + category + 'Accent',
                      borderLeft: '4px solid', borderLeftColor: 'schedule.' + category + 'Accent',
                      backgroundColor: 'schedule.' + category + 'Bg',
                      color: 'schedule.' + category + 'Text',
                      outline: selected ? '2px solid' : 'none',
                      '&:hover': { boxShadow: 2 },
                      '&.Mui-focusVisible': { outline: '2px solid', outlineOffset: 2 }
                    }}>
                    <Typography component="span" sx={{ display: 'block', fontWeight: 'bold' }}>
                      {fitnessClass.name}
                    </Typography>
                    <Typography component="span" sx={{ display: 'block', mt: 0.5 }}>
                      {session.startTime} – {session.endTime}
                    </Typography>
                    <Typography component="span" variant="body2" sx={{ display: 'block', mt: 1 }}>
                      Trainer: {trainer?.name}
                    </Typography>
                    <Typography component="span" variant="body2" sx={{ display: 'block', mt: 0.5 }}>
                      Location: {getFacilityName(session.facility)}
                    </Typography>
                  </ButtonBase>
                )
              })}
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export default MobileScheduleList
