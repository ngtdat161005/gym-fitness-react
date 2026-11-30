import Chip from '@mui/material/Chip'

const tierColors = {
  Gold: { bgcolor: '#FEF3C7', color: '#78350F' },
  Diamond: { bgcolor: '#EDE9FE', color: '#4C1D95' },
  VIP: { bgcolor: '#374151', color: '#F3F4F6' }
}

// "Diamond 12m", or "No active plan"
function PlanChip({ membership }) {
  if (!membership) {
    return <Chip size="small" label="No active plan" variant="outlined" />
  }
  const label = membership.tier + ' ' + membership.durationMonths + 'm'
  return <Chip size="small" label={label} sx={tierColors[membership.tier]} />
}

export default PlanChip
