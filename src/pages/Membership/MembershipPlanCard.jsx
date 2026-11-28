import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import MembershipPrice from './MembershipPrice.jsx'

function MembershipPlanCard({ plan, tier, selected, onSelect, groupName }) {
  return (
    <Box component="label" className="membership-plan">
      <input
        type="radio"
        name={groupName}
        value={plan.tier}
        checked={selected}
        onChange={onSelect}
        aria-label={plan.tier + ', ' + plan.price.toLocaleString('vi-VN') + ' VND, ' + plan.durationMonths + ' months'}
      />
      <span className="membership-radio-dot" aria-hidden="true" />
      <Box className="membership-plan-name">
        <Typography component="span" className="membership-tier-name">{plan.tier}</Typography>
        <Typography component="span" className="membership-tier-description">{tier.description}</Typography>
      </Box>
      <Box className="membership-plan-price">
        <MembershipPrice price={plan.price} />
        <Typography component="span" className="membership-price-period">
          {plan.durationMonths === 3 ? '/ 3 months' : '/ year'}
        </Typography>
      </Box>
    </Box>
  )
}

export default MembershipPlanCard
