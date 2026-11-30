import { useContext, useState } from 'react'
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import AuthContext from '../context/AuthContext.js'

const adminLinks = [
  { path: '/admin/classes', label: 'Classes' },
  { path: '/admin/members', label: 'Members' },
  { path: '/admin/trainers', label: 'Trainers' }
]

// Layout for every /admin page: its own header, no public menu or footer
function AdminLayout() {
  const { logout } = useContext(AuthContext)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const activeLink = adminLinks.find((link) => location.pathname.startsWith(link.path))

  async function handleLogout() {
    if (loggingOut) return
    setLoggingOut(true)
    setError('')
    try {
      await logout()
      navigate('/', { replace: true })
    } catch (error) {
      setError(error.message)
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Box component="header" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'schedule.line' }}>
        <Box
          sx={{
            maxWidth: 1400,
            mx: 'auto',
            px: 2,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            columnGap: 2
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 2 }}>
            <FitnessCenterIcon color="primary" />
            <Typography sx={{ fontWeight: 'bold' }}>Gym Fitness</Typography>
            <Chip label="Admin" size="small" variant="outlined" />
          </Box>

          {/* On small screens the links move to their own row and scroll sideways */}
          <Tabs
            component="nav"
            aria-label="Admin navigation"
            value={activeLink ? activeLink.path : false}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              order: { xs: 3, md: 0 },
              width: { xs: '100%', md: 'auto' },
              '& .MuiTab-root': { textTransform: 'none' }
            }}
          >
            {adminLinks.map((link) => (
              <Tab key={link.path} label={link.label} value={link.path} component={RouterLink} to={link.path} />
            ))}
          </Tabs>

          <Box sx={{ display: 'flex', gap: 1, py: 1 }}>
            <Button component={RouterLink} to="/" color="inherit" sx={{ textTransform: 'none' }}>View site</Button>
            <Button onClick={handleLogout} disabled={loggingOut} color="inherit" sx={{ textTransform: 'none' }}>
              {loggingOut ? 'Logging out...' : 'Logout'}
            </Button>
          </Box>
        </Box>
      </Box>

      <Box component="main" sx={{ maxWidth: 1400, mx: 'auto', px: 2, py: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Outlet />
      </Box>
    </Box>
  )
}

export default AdminLayout
