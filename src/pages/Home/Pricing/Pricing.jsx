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
      <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
        Every plan covers all three locations. Compare the tiers below, then choose quarterly or yearly on the
        membership page.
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
        <PricingCard
          title="Gold"
          description="Gym floor, free weights and lockers at all three locations. Ideal if you train on your own."
        />
        <PricingCard
          title="Diamond"
          description="Everything in Gold, plus group classes, a towel set on loan each visit and free motorbike
          parking."
        />
        <PricingCard
          title="VIP"
          description="Everything in Diamond, plus a VIP-only shared training area, sauna, steam room and lounge."
        />
      </Box>
    </Box>
  )
}

export default Pricing