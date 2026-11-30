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
          description="Train together in instructor-led group classes."
        />

        <ServiceCard
          Icon={SelfImprovementIcon}
          title="Yoga"
          description="Practice flexibility, balance and breathing through yoga."
        />

        <ServiceCard
          Icon={DirectionsRunIcon}
          title="Treadmill"
          description="Build endurance with walking and running workouts."
        />
      </Box>
    </Box>
  )
}

export default Services