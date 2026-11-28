import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import { Link as RouterLink } from 'react-router-dom'

function MembershipSummary({ membership, user, upcomingCount }) {
  const startDate = new Date(membership.startDate + 'T12:00:00').toLocaleDateString('en-GB')
  const endDate = new Date(membership.endDate + 'T12:00:00').toLocaleDateString('en-GB')

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
      <Paper variant="outlined" sx={{
        p: { xs: 2.5, sm: 3 }, borderRadius: 3, minHeight: 240,
        backgroundColor: 'schedule.cardioBg', color: 'schedule.cardioText',
        borderColor: 'schedule.cardioAccent', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 'bold', letterSpacing: 2 }}>GYM FITNESS</Typography>
          <Chip label="Active" color="success" size="small" />
        </Box>
        <Box sx={{ my: 3 }}>
          <Typography component="h2" variant="h4" sx={{ textTransform: 'capitalize', fontWeight: 'bold' }}>{membership.tier}</Typography>
          <Typography variant="body2">{membership.canBookClasses ? 'Gym and group classes' : 'Gym access'}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'end' }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ textTransform: 'uppercase', overflowWrap: 'anywhere', fontWeight: 'bold' }}>{user.name}</Typography>
            <Typography variant="body2">GF-{String(user.id).padStart(6, '0')}</Typography>
          </Box>
          <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
            <Typography variant="body2">Valid until</Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{endDate}</Typography>
          </Box>
        </Box>
      </Paper>
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2.5 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Typography color="text.secondary" variant="body2">Days left</Typography>
            <Typography component="p" variant="h4">{membership.daysLeft}</Typography>
          </Paper>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Typography color="text.secondary" variant="body2">Upcoming classes</Typography>
            <Typography component="p" variant="h4">{upcomingCount ?? '—'}</Typography>
          </Paper>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
          <CheckCircleOutlineIcon sx={{ color: 'membership.check', fontSize: 20, mt: 0.25 }} />
          <Typography variant="body2" color="text.secondary">
            {membership.canBookClasses ? 'Group classes included' : 'Group classes not included'} · {membership.durationMonths}-month plan · started {startDate}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Button component={RouterLink} to="/classes" variant="contained">Browse schedule</Button>
          <Button component={RouterLink} to="/membership" variant="outlined" sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>View plans</Button>
        </Box>
      </Box>
    </Box>
  )
}

export default MembershipSummary
