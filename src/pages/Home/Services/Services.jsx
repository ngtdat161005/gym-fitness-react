import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import GroupsIcon from '@mui/icons-material/Groups'
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement'
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun'
import ServiceCard from './ServicesCard.jsx'
function Services() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        scrollMarginTop: (theme) => theme.trello.appBarHeight,
        maxWidth: 1200,
        mx: 'auto',
        px: 2,
        py: 6
      }}
    >
      <Typography
        component="h2"
        variant="h4"
        sx={{
          textAlign: 'center',
          fontWeight: 'bold'
        }}
      >
        Our{' '}
        <Box
          component="span"
          sx={{
            color: 'primary.main'
          }}
        >
          Services
        </Box>
      </Typography>
      <Box
        sx={{
          mt: 4,
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: 3
        }}
      >
        <ServiceCard
          Icon={GroupsIcon}
          title="Group Training"
          description="Instructor-led Strength and Cardio classes in small groups. Your trainer sets the pace,
          demonstrates each exercise and keeps the session on track."
        />

        <ServiceCard
          Icon={SelfImprovementIcon}
          title="Yoga"
          description="Calm sessions that build flexibility, balance and steady breathing. Each pose is shown step
          by step, with easier options for beginners."
        />

        <ServiceCard
          Icon={DirectionsRunIcon}
          title="Cardio Zone"
          description="Treadmills and cardio machines on every training floor. Use them on your own whenever the
          club is open — no booking needed."
        />
      </Box>
    </Box>
  )
}

export default Services