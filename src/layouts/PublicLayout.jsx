import Box from '@mui/material/Box'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header/Header.jsx'
import Footer from '../components/Footer/Footer.jsx'

function PublicLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        color: 'text.primary',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Header />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          paddingTop: (theme) => theme.trello.appBarHeight
        }}
      >
        <Outlet />
      </Box>

      <Footer />
    </Box>
  )
}

export default PublicLayout