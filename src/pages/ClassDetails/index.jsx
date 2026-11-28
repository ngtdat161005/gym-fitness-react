import { getFacilityName } from '../../data/facilities.js'
import { useContext } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Button from '@mui/material/Button'
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import DataContext from '../../context/DataContext.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import usePublicSchedule from '../../hooks/usePublicSchedule.js'
import WeeklySchedule from '../../components/WeeklySchedule/WeeklySchedule.jsx'

function ClassDetails() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { classes, trainers, loading, error, reload } = useContext(DataContext)
  const schedule = usePublicSchedule(Number(id), searchParams.get('month') || '')
  const { sessions } = schedule
  const fitnessClass = classes.find((item) => item.id === Number(id))

  if (loading || error) {
    return <DataStatus loading={loading} error={error} onRetry={reload} />
  }

  if (!fitnessClass) {
    return <Typography component="h1" sx={{ p: 4 }}>Class not found</Typography>
  }

  const selectedSession = sessions.find((session) => {
    return session.id === Number(searchParams.get('session')) &&
      session.classId === fitnessClass.id && session.status === 'scheduled'
  })
  const trainer = trainers.find((item) => item.id === selectedSession?.trainerId)

  function changeMonth(month) {
    schedule.setMonth(month)
    setSearchParams({ month })
  }

  function selectSession(session) {
    setSearchParams({ session: session.id, month: session.date.slice(0, 7) })
  }

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', px: 2, py: 6 }}>
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
        <Link component={RouterLink} to="/classes" color="inherit" underline="hover">Classes</Link>
        <Typography color="text.primary" aria-current="page">{fitnessClass.name}</Typography>
      </Breadcrumbs>
      <Typography sx={{ color: 'primary.main', mb: 1 }}>{fitnessClass.category}</Typography>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 'bold', mb: 3 }}>
        {fitnessClass.name}
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 3 }}>{fitnessClass.description}</Typography>
      <Typography sx={{ mb: 5 }}>
        Trainers: {fitnessClass.trainers.length > 0
          ? fitnessClass.trainers.map((trainer) => trainer.name).join(', ')
          : 'No trainer is currently assigned.'}
      </Typography>

      {selectedSession && (
        <Paper variant="outlined" sx={{ p: 3, mb: 4, borderColor: 'schedule.line', backgroundColor: 'schedule.surface' }}>
          <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Your selected session</Typography>
          <Typography sx={{ mb: 1 }}>{new Date(selectedSession.date + 'T12:00:00').toLocaleDateString('en-GB', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
          })} · {selectedSession.startTime} – {selectedSession.endTime}</Typography>
          <Typography sx={{ mb: 2 }}>Trainer: {trainer?.name}</Typography>
          <Typography sx={{ mb: 2 }}>Location: {getFacilityName(selectedSession.facility)}</Typography>
          <Typography sx={{ color: 'text.secondary', mb: 3 }}>A Diamond or VIP membership valid on the session date is required to book group classes.</Typography>
          <Button component={RouterLink} to="/login" variant="contained">Login to book</Button>
        </Paper>
      )}

      <Typography component="h2" variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
        Class Schedule
      </Typography>
      <WeeklySchedule key={fitnessClass.id} sessions={sessions} classId={fitnessClass.id}
        initialDate={selectedSession?.date} selectedSessionId={selectedSession?.id} onSelect={selectSession}
        month={schedule.month} onMonthChange={changeMonth}
        loading={schedule.loading} error={schedule.error} onRetry={schedule.reload} />

    </Box>
  )
}

export default ClassDetails
