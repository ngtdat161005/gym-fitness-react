import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import { useContext } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import DataContext from '../../context/DataContext.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import usePublicSchedule from '../../hooks/usePublicSchedule.js'
import WeeklySchedule from '../../components/WeeklySchedule/WeeklySchedule.jsx'
import SelectedSession from './SelectedSession.jsx'

function ClassDetails() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { classes, trainers, loading, error, reload } = useContext(DataContext)
  const schedule = usePublicSchedule(Number(id), searchParams.get('month') || '')
  const { sessions } = schedule
  const fitnessClass = classes.find((item) => item.id === Number(id))
  usePageMeta(
    fitnessClass ? fitnessClass.name + ' — Gym Fitness' : pageMeta.classDetails.title,
    pageMeta.classDetails.description
  )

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
        <SelectedSession session={selectedSession} className={fitnessClass.name} trainerName={trainer?.name} />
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
