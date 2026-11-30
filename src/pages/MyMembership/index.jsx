import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import { useContext } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import { Link as RouterLink } from 'react-router-dom'
import AuthContext from '../../context/AuthContext.js'
import useMemberRequest from '../../hooks/useMemberRequest.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import { getFacilityName } from '../../data/facilities.js'
import MembershipSummary from './MembershipSummary.jsx'

function MyMembership() {
  usePageMeta(pageMeta.myMembership.title, pageMeta.myMembership.description)
  const { user } = useContext(AuthContext)
  const membership = useMemberRequest('member/my-membership.php')
  const bookings = useMemberRequest('member/my-bookings.php')
  const upcoming = bookings.data?.upcoming || []

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, py: 6 }}>
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
        <Typography color="text.primary" aria-current="page">My membership</Typography>
      </Breadcrumbs>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 'bold', mb: 4, fontSize: { xs: '2rem', sm: '3rem' } }}>My membership</Typography>
      <DataStatus loading={membership.loading} error={membership.error} onRetry={membership.reload} />
      {!membership.loading && !membership.error && (
        membership.data.current ? (
          <MembershipSummary membership={membership.data.current} user={user}
            upcomingCount={bookings.data ? upcoming.length : null} />
        ) : (
          <Box>
            <DataStatus empty emptyMessage="You do not have an active membership. Contact the gym to activate a plan." />
            <Button component={RouterLink} to="/membership" variant="outlined" sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>View plans</Button>
          </Box>
        )
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mt: 5, mb: 2 }}>
        <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold' }}>Upcoming classes</Typography>
        <Button component={RouterLink} to="/my-bookings" sx={{ color: 'membership.accent' }}>See all</Button>
      </Box>
      <DataStatus loading={bookings.loading} error={bookings.error} onRetry={bookings.reload}
        empty={Boolean(bookings.data) && upcoming.length === 0} emptyMessage="You have no upcoming classes." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        {upcoming.slice(0, 2).map((booking) => (
          <Paper key={booking.id} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Link component={RouterLink} to={'/classes/' + booking.classId} color="inherit" underline="hover" sx={{ fontWeight: 'bold' }}>
              {booking.className}
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {new Date(booking.date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · {booking.startTime} – {booking.endTime}
            </Typography>
            <Typography variant="body2" color="text.secondary">{getFacilityName(booking.facility)}</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  )
}

export default MyMembership
