import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PricingCard from './PricingCard.jsx'
function Pricing() {
  return (
    <Box
      component="section"
      id="pricing"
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
          Pricing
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
        <PricingCard title="Gold" />
        <PricingCard title="Diamond" />
        <PricingCard title="VIP" />
      </Box>
    </Box>
  )
}

export default Pricing