import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import { useContext } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import ClassCard from './ClassCard.jsx'
import WeeklySchedule from '../../components/WeeklySchedule/WeeklySchedule.jsx'
import DataContext from '../../context/DataContext.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import usePublicSchedule from '../../hooks/usePublicSchedule.js'
import Trainers from './Trainers/Trainers.jsx'

function Classes() {
  usePageMeta(pageMeta.classes.title, pageMeta.classes.description)
  const { classes, loading, error, reload } = useContext(DataContext)
  const schedule = usePublicSchedule()
  const navigate = useNavigate()

  function viewSession(session) {
    navigate('/classes/' + session.classId + '?session=' + session.id + '&month=' + session.date.slice(0, 7))
  }

  if (loading || error) {
    return <DataStatus loading={loading} error={error} onRetry={reload} />
  }

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', px: 2, py: 6 }}>
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
        <Typography color="text.primary" aria-current="page">Classes</Typography>
      </Breadcrumbs>
      <Typography
        component="h1"
        variant="h3"
        sx={{ fontWeight: 'bold', mb: 2 }}
      >
        Classes & Trainers
      </Typography>

      <Typography sx={{ color: 'text.secondary', mb: 4 }}>
        Meet the trainers who lead our classes, read what each class covers, then pick a date in the monthly
        timetable. Classes run in two-hour blocks between 07:00 and 22:00. Members with a Diamond or VIP plan valid
        on the session date can book online. Cancel at least two hours before the start.
      </Typography>

      <Trainers />


      <Typography component="h2" variant="h4" sx={{ fontWeight: 'bold', mt: 6, mb: 3 }}>
        Explore Classes
      </Typography>
      <DataStatus empty={classes.length === 0} emptyMessage="No classes are available." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {classes.map((fitnessClass) => (
          <ClassCard key={fitnessClass.id} id={fitnessClass.id} name={fitnessClass.name}
            category={fitnessClass.category} description={fitnessClass.description} />
        ))}
      </Box>
      <Box sx={{ mt: 6 }}>
        <WeeklySchedule sessions={schedule.sessions} onSelect={viewSession}
          month={schedule.month} onMonthChange={schedule.setMonth}
          category={schedule.category} onCategoryChange={schedule.setCategory}
          loading={schedule.loading} error={schedule.error} onRetry={schedule.reload} />
      </Box>
    </Box>
  )
}

export default Classes
