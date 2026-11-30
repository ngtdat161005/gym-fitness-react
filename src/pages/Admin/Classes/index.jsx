import { useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import ClassList from './ClassList.jsx'
import Bookings from './Bookings.jsx'
import AdminSessions from '../Sessions/index.jsx'

const tabs = [
  { value: 'list', label: 'Class list' },
  { value: 'schedule', label: 'Weekly schedule' },
  { value: 'bookings', label: 'Bookings' }
]

function AdminClasses() {
  // The open tab is kept in the URL (?tab=bookings) so refreshing the page keeps it
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const tab = tabs.some((item) => item.value === requested) ? requested : 'list'

  function changeTab(event, value) {
    setParams({ tab: value })
  }

  return (
    <Box>
      <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>Classes</Typography>
      <Tabs value={tab} onChange={changeTab} variant="scrollable" aria-label="Class management" sx={{ mb: 3 }}>
        {tabs.map((item) => (
          <Tab
            key={item.value}
            value={item.value}
            label={item.label}
            id={'admin-' + item.value + '-tab'}
            aria-controls={'admin-' + item.value + '-panel'}
            sx={{ textTransform: 'none' }}
          />
        ))}
      </Tabs>
      <Box role="tabpanel" id={'admin-' + tab + '-panel'} aria-labelledby={'admin-' + tab + '-tab'}>
        {tab === 'list' && <ClassList />}
        {tab === 'schedule' && <AdminSessions />}
        {tab === 'bookings' && <Bookings />}
      </Box>
    </Box>
  )
}

export default AdminClasses
