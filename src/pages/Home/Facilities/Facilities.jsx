import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import FacilityCard from './FacilityCard.jsx'
function Facilities() {
  return (
    <Box
      component="section"
      id="facilities"
      sx={{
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
          sx={{ color: 'primary.main' }}
        >
          Locations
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
        <FacilityCard
          id="gym-district-1"
          title="Gym Fitness — District 1"
          location="District 1, Ho Chi Minh City"
          description="Our city-centre club, with a window-side cardio floor that suits a quick session before or
          after work."
          mapUrl="https://www.google.com/maps/search/?api=1&query=District+1+Ho+Chi+Minh+City"
          image="images/facilities/district-1.jpg"
          imageAlt="Treadmills facing large windows at Gym Fitness District 1"
        />

        <FacilityCard
          id="gym-district-7"
          title="Gym Fitness — District 7"
          location="District 7, Ho Chi Minh City"
          description="A spacious club in District 7, with a range of machines for cardio and strength training."
          mapUrl="https://www.google.com/maps/search/?api=1&query=District+7+Ho+Chi+Minh+City"
          image="images/facilities/district-7.jpg"
          imageAlt="Training floor with exercise machines at Gym Fitness District 7"
        />

        <FacilityCard
          id="gym-thu-duc"
          title="Gym Fitness — Thu Duc"
          location="Thu Duc, Ho Chi Minh City"
          description="Our strength-focused club, with squat racks and plenty of free-weight space for lifting
          days."
          mapUrl="https://www.google.com/maps/search/?api=1&query=Thu+Duc+Ho+Chi+Minh+City"
          image="images/facilities/thu-duc.jpg"
          imageAlt="Strength area with squat racks at Gym Fitness Thu Duc"
        />
      </Box>
    </Box>
  )
}

export default Facilities