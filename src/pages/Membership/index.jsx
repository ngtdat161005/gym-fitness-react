import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
// Adapted from Lucian UX/UI Prompt #056, MIT License (c) 2026 Seokwoooo.
import { useContext, useId, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import CheckIcon from '@mui/icons-material/Check'
import { Link as RouterLink } from 'react-router-dom'
import DataContext from '../../context/DataContext.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import membershipTiers from '../../data/membershipTiers.js'
import MembershipPlanCard from './MembershipPlanCard.jsx'
import './membership.css'

function Membership() {
  usePageMeta(pageMeta.membership.title, pageMeta.membership.description)
  const selectorId = useId()
  const { plans: membershipPlans, loading, error, reload } = useContext(DataContext)
  const [durationMonths, setDurationMonths] = useState(12)
  const [preferredTier, setSelectedTier] = useState('Diamond')
  const visiblePlans = membershipPlans.filter((plan) => plan.durationMonths === durationMonths)
  const selectedPlan = visiblePlans.find((plan) => plan.tier === preferredTier) || visiblePlans[0]
  const selectedTier = selectedPlan?.tier
  const tier = membershipTiers.find((item) => item.name === selectedTier)
  const selectedIndex = visiblePlans.findIndex((plan) => plan.tier === selectedTier)
  const quarterlyPlan = membershipPlans.find((plan) => plan.tier === selectedTier && plan.durationMonths === 3)
  const yearlyPlan = membershipPlans.find((plan) => plan.tier === selectedTier && plan.durationMonths === 12)
  let yearlySaving = null
  if (yearlyPlan && quarterlyPlan && quarterlyPlan.price > 0) {
    yearlySaving = Math.floor((1 - yearlyPlan.price / (quarterlyPlan.price * 4)) * 100)
  }

  function handleDurationChange(event) {
    setDurationMonths(Number(event.target.value))
  }

  function handleTierChange(event) {
    setSelectedTier(event.target.value)
  }

  function handleContact() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  if (loading || error) {
    return <DataStatus loading={loading} error={error} onRetry={reload} />
  }

  if (membershipPlans.length === 0) {
    return <DataStatus empty emptyMessage="No membership plans are available." />
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, py: { xs: 4, sm: 6 } }}>
      <Typography component="h1" variant="h3"
        sx={{ fontSize: { xs: 32, sm: 48 }, fontWeight: 'bold', textAlign: 'center', mb: 2 }}>
        Membership Plans
      </Typography>
      <Typography sx={{ color: 'membership.muted', textAlign: 'center', mb: 4 }}>
        Choose quarterly or yearly, then compare what each tier includes. Contact our team to arrange activation on
        your account.
      </Typography>

      <Box className="membership-selector">
        <Box component="fieldset" className="membership-duration">
          <legend className="membership-sr-only">Membership duration</legend>
          <span className="membership-duration-knob" aria-hidden="true"
            style={{ transform: durationMonths === 12 ? 'translateX(100%)' : 'translateX(0)' }} />
          <label className="membership-duration-option">
            <input type="radio" name={selectorId + '-duration'} value={3}
              checked={durationMonths === 3} onChange={handleDurationChange} />
            <span>Quarterly</span>
          </label>
          <label className="membership-duration-option">
            <input type="radio" name={selectorId + '-duration'} value={12}
              checked={durationMonths === 12} onChange={handleDurationChange} />
            <span>Yearly</span>
            {yearlySaving !== null && <span className={durationMonths === 12 ? 'membership-saving membership-saving-wiggle' : 'membership-saving'}>
              Save {yearlySaving}%
            </span>}
          </label>
        </Box>

        {!selectedPlan && <DataStatus empty emptyMessage="No plans are available for this duration." />}
        {selectedPlan && <>
          <Box component="fieldset" className="membership-plans">
            <legend className="membership-sr-only">Membership tier</legend>
            <span className="membership-selection-ring" aria-hidden="true"
              style={{ transform: 'translateY(' + selectedIndex * 118 + 'px)' }} />
            {visiblePlans.map((plan) => (
              <MembershipPlanCard key={plan.tier} plan={plan}
                tier={membershipTiers.find((item) => item.name === plan.tier)}
                selected={selectedTier === plan.tier} onSelect={handleTierChange}
                groupName={selectorId + '-tier'} />
            ))}
          </Box>

          <Box className="membership-details" aria-live="polite" aria-atomic="true">
            <Typography component="h2" className="membership-benefits-heading">Included with {selectedTier}</Typography>
            <Box component="ul" className="membership-benefits" key={selectedTier}>
              {tier.benefits.map((benefit, index) => (
                <Box component="li" key={benefit} style={{ '--benefit-index': index }}>
                  <CheckIcon aria-hidden="true" />
                  <span>{benefit}</span>
                </Box>
              ))}
            </Box>
            <Typography className="membership-note">{tier.note}</Typography>
            <Typography className="membership-total">
            Total: {selectedPlan.price.toLocaleString('vi-VN')} ₫ for {durationMonths} months
            </Typography>
          </Box>

          <Button component={RouterLink} to="/contact" variant="contained" onClick={handleContact}
            className="membership-cta">
          Contact us about {selectedTier}
          </Button>
          <Typography className="membership-activation-note">
          Our team will help you activate your membership.
          </Typography>
        </>}
      </Box>
    </Box>
  )
}

export default Membership
