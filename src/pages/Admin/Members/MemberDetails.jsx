import { useState } from 'react'
import Box from '@mui/material/Box'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import AssignPlanForm from './AssignPlanForm.jsx'
import { displayDate } from './memberDates.js'

const stateColors = { active: 'success', expired: 'default', cancelled: 'error', upcoming: 'info' }

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Loaded only when the row is opened. Two tabs: Info and Plans.
function MemberDetails({ memberId, onAssigned }) {
  const details = useMemberRequest('admin/member-details.php?id=' + memberId, { keepPreviousData: true })
  const [tab, setTab] = useState('info')
  const data = details.data

  function handleAssigned() {
    details.reload()
    onAssigned()
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: 'background.default' }}>
      <Tabs value={tab} onChange={(event, value) => setTab(value)} aria-label="Member profile tabs"
        sx={{ mb: 2 }}>
        <Tab label="Info" value="info" sx={{ textTransform: 'none' }} />
        <Tab label="Plans" value="plans" sx={{ textTransform: 'none' }} />
      </Tabs>

      <DataStatus loading={details.loading && !data} error={details.error} onRetry={details.reload} />

      {data && tab === 'info' && (
        <Box component="dl"
          sx={{ m: 0, display: 'grid', gridTemplateColumns: '100px minmax(0, 1fr)', gap: 1.5 }}>
          <Typography component="dt" color="text.secondary">Name</Typography>
          <Typography component="dd" sx={{ m: 0 }}>{data.member.name}</Typography>
          <Typography component="dt" color="text.secondary">Email</Typography>
          <Typography component="dd" sx={{ m: 0, overflowWrap: 'anywhere' }}>{data.member.email}</Typography>
          <Typography component="dt" color="text.secondary">Phone</Typography>
          <Typography component="dd" sx={{ m: 0 }}>{data.member.phone || '—'}</Typography>
        </Box>
      )}

      {data && tab === 'plans' && (
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(280px, 1fr)' } }}>
          <Box>
            <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Plan history</Typography>
            <DataStatus empty={data.memberships.length === 0} emptyMessage="No plans yet." />
            {data.memberships.map((plan) => (
              <Box
                key={plan.id}
                sx={{
                  py: 1.5,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 1,
                  borderTop: '1px solid',
                  borderColor: 'schedule.line'
                }}
              >
                <Box>
                  <Typography variant="body2">{plan.tier} {plan.durationMonths}m</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {displayDate(plan.startDate)} – {displayDate(plan.endDate)}
                  </Typography>
                </Box>
                <Chip size="small" label={capitalize(plan.state)} color={stateColors[plan.state] || 'default'} />
              </Box>
            ))}
          </Box>
          <AssignPlanForm userId={memberId} onAssigned={handleAssigned} />
        </Box>
      )}
    </Box>
  )
}

export default MemberDetails
