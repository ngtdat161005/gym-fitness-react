import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'

function PricingCard({ title }) {
  function handleViewDetails() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  return (
    <Box
      sx={{
        backgroundColor: 'background.paper',
        p: 3,
        borderRadius: 2
      }}
    >
      <Typography
        component="h3"
        variant="h5"
        sx={{
          color: 'primary.main',
          fontWeight: 'bold',
          mb: 2
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          color: 'text.secondary',
          mb: 3
        }}
      >
        Explore membership durations, prices and benefits.
      </Typography>

      <Button
        component={RouterLink}
        to="/membership"
        onClick={handleViewDetails}
        variant="outlined"
      >
        View Details
      </Button>
    </Box>
  )
}

export default PricingCard