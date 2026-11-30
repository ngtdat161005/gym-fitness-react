import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import { useContext } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { Link as RouterLink } from 'react-router-dom'
import AuthContext from '../../context/AuthContext.js'
import useMemberRequest from '../../hooks/useMemberRequest.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import PersonalInformation from './PersonalInformation.jsx'
import Security from './Security.jsx'

function Profile() {
  usePageMeta(pageMeta.profile.title, pageMeta.profile.description)
  const { user } = useContext(AuthContext)
  const profile = useMemberRequest('member/profile.php')
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const data = profile.data

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 6 }}>
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
        <Typography color="text.primary" aria-current="page">Profile</Typography>
      </Breadcrumbs>
      <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>Profile</Typography>
      <DataStatus loading={profile.loading} error={profile.error} onRetry={profile.reload} />
      {data && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', color: 'primary.contrastText' }}>{initials}</Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold', overflowWrap: 'anywhere' }}>{user.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                {data.role}{data.role === 'member' && ' · ' + (data.membershipTier || 'No active plan')}
                {' · Since ' + new Date(data.joinedDate + 'T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
              </Typography>
            </Box>
          </Box>
          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2 }}>
            <Typography component="h2" variant="h6" sx={{ fontWeight: 'bold' }}>Account</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>Your email is used to sign in.</Typography>
            <Box component="dl" sx={{ m: 0 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', sm: '120px 1fr auto' }, gap: 1, alignItems: 'center', py: 2, borderTop: '1px solid', borderColor: 'schedule.line' }}>
                <Typography component="dt" color="text.secondary">Email</Typography>
                <Typography component="dd" sx={{ m: 0, overflowWrap: 'anywhere', gridColumn: { xs: 1, sm: 'auto' } }}>{data.email}</Typography>
                <LockOutlinedIcon fontSize="small" titleAccess="Email is read only" sx={{ color: 'text.secondary', gridColumn: { xs: 2, sm: 'auto' }, gridRow: { xs: '1 / 3', sm: 'auto' } }} />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '120px 1fr' }, gap: 1, py: 2, borderTop: '1px solid', borderColor: 'schedule.line' }}>
                <Typography component="dt" color="text.secondary">Account type</Typography>
                <Typography component="dd" sx={{ m: 0, textTransform: 'capitalize' }}>{data.role}</Typography>
              </Box>
            </Box>
          </Paper>
          <PersonalInformation profile={data} />
          <Security />
        </Box>
      )}
    </Box>
  )
}

export default Profile
