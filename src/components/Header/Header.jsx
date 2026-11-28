import { useColorScheme } from '@mui/material/styles'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import Box from '@mui/material/Box'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness'
import Typography from '@mui/material/Typography'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import { useContext, useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import Button from '@mui/material/Button'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import Paper from '@mui/material/Paper'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import Menu from '@mui/material/Menu'
import Alert from '@mui/material/Alert'
import AuthContext from '../../context/AuthContext.js'

function ModeSelector() {
  const { mode, setMode } = useColorScheme()


  const handleChange = (event) => {
    const selectedMode = event.target.value
    setMode(selectedMode)
  }

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
      <InputLabel id="label-select-dark-light-mode">Mode</InputLabel>
      <Select
        labelId="label-select-dark-light-mode"
        id="select-dark-light-mode"
        value={mode}
        label="Mode"
        onChange={handleChange}
      >
        <MenuItem value="light">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LightModeIcon fontSize="small" color="primary" />
          Light
          </div>
        </MenuItem>
        <MenuItem value="dark">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DarkModeOutlinedIcon fontSize="small" color="primary" />
          Dark
          </div>
        </MenuItem>
        <MenuItem value="system">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SettingsBrightnessIcon fontSize="small" color="primary" />
          System
          </Box>
        </MenuItem>
      </Select>
    </FormControl>
  )
}

function Header() {
  const { user, loading, logout } = useContext(AuthContext)
  const [accountAnchor, setAccountAnchor] = useState(null)
  const [loggingOut, setLoggingOut] = useState(false)
  const [authError, setAuthError] = useState('')
  const navigate = useNavigate()

  function openAccount(event) {
    closeMenu()
    setAuthError('')
    setAccountAnchor(event.currentTarget)
  }

  function closeAccount() {
    setAccountAnchor(null)
  }

  async function handleLogout() {
    if (loggingOut) {
      return
    }
    setLoggingOut(true)
    setAuthError('')
    try {
      await logout()
      closeAccount()
      navigate('/login', { replace: true })
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setLoggingOut(false)
    }
  }
  const [menuOpen, setMenuOpen] = useState(false)
  const [gymsOpen, setGymsOpen] = useState(false)

  function toggleGyms() {
    setGymsOpen(!gymsOpen)
  }
  function toggleMenu() {
    setMenuOpen(!menuOpen)
    setGymsOpen(false)
  }

  function closeMenu() {
    setMenuOpen(false)
    setGymsOpen(false)
  }

  function openMembership() {
    closeMenu()
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  let mobileMenuDisplay = 'none'

  if (menuOpen) {
    mobileMenuDisplay = 'flex'
  }

  let menuButtonIcon = <MenuIcon />

  if (menuOpen) {
    menuButtonIcon = <CloseIcon />
  }
  function openGymsOnHover(event) {
    if (event.pointerType === 'mouse') {
      setGymsOpen(true)
    }
  }

  function closeGymsOnLeave(event) {
    if (event.pointerType === 'mouse') {
      setGymsOpen(false)
    }
  }

  function closeGymsOnBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setGymsOpen(false)
    }
  }

  function handleGymsKeyDown(event) {
    if (event.key === 'Escape') {
      setGymsOpen(false)
      event.currentTarget.querySelector('button').focus()
    }
  }
  return (
    <Box
      component="header"
      sx={{
        position : 'fixed',
        top : 0,
        left : 0,
        right : 0,
        zIndex : 1000,
        boxShadow : '0 5px 10px hsla(0, 0%, 0%, 0.3)',
        '&::before': {
          content : '""',
          position : 'absolute',
          top : 0,
          left : 0,
          right : 0,
          bottom : 0,
          backgroundColor : 'hsla(0, 0%, 100%, 0.1)',
          backdropFilter : 'blur(10px)'
        }
      }}
    >
      <Box sx={{
        position : 'relative',
        zIndex : 1,
        width : '100%',
        height : (theme) => theme.trello.appBarHeight,
        display : 'flex',
        alignItems : 'center',
        justifyContent : 'space-between',
        paddingLeft : { xs: '8px', md: '20px' },
        paddingRight : { xs: '8px', md: '20px' }
      }}>
        <Box sx={{
          display : 'flex',
          alignItems : 'center',
          gap : '8px'
        }}>
          <FitnessCenterIcon sx={{ color : 'primary.main' }} />

          <Typography
            component="span"
            variant="h6"
            sx={{
              display : { xs: 'none', sm: 'inline' },
              fontSize : { xs: '16px', md: '20px' },
              whiteSpace : 'nowrap'
            }}
          >
            Gym Fitness
          </Typography>
        </Box>
        <Box
          component="nav"
          id="main-navigation"
          sx={{
            display : { xs: mobileMenuDisplay, lg: 'flex' },
            position : { xs: 'absolute', lg: 'static' },
            top : '100%',
            left : 0,
            right : 0,
            flexDirection : { xs: 'column', lg: 'row' },
            alignItems : { lg: 'center' },
            whiteSpace : 'nowrap',
            backgroundColor : {
              xs: 'background.paper',
              lg: 'transparent'
            },
            padding : { xs: '20px', lg: 0 },
            gap : '20px',
            maxHeight : (theme) =>
              `calc(100dvh - ${theme.trello.appBarHeight})`,
            overflowY : {
              xs: 'auto',
              lg: 'visible'
            }
          }}
        >
          <Link
            href="/#home"
            color="inherit"
            underline="none"
            sx={{
              '&:hover': {
                color : 'primary.main'
              }
            }}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            href="/#about"
            color="inherit"
            underline="none"
            sx={{
              '&:hover': {
                color : 'primary.main'
              }
            }}
            onClick={closeMenu}
          >
            About
          </Link>
          <Box
            onPointerEnter={openGymsOnHover}
            onPointerLeave={closeGymsOnLeave}
            onBlur={closeGymsOnBlur}
            onKeyDown={handleGymsKeyDown}
            sx={{ position: 'relative' }}
          >
            <Button
              color="inherit"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={toggleGyms}
              aria-expanded={gymsOpen}
              aria-controls={gymsOpen ? 'gyms-navigation' : undefined}
              sx={{
                p: 0,
                minWidth: 0,
                justifyContent: 'flex-start',
                textTransform: 'none',
                fontSize: 'inherit',
                fontWeight: 'inherit',
                lineHeight: 'inherit',
                '&:hover': {
                  color: 'primary.main',
                  backgroundColor: 'transparent'
                }
              }}
            >
              Our Gyms
            </Button>

            {gymsOpen && (
              <Paper
                id="gyms-navigation"
                elevation={4}
                sx={{
                  position: {
                    xs: 'static',
                    lg: 'absolute'
                  },
                  top: '100%',
                  left: 0,
                  minWidth: 220,
                  py: 1,
                  zIndex: 1
                }}
              >
                <MenuItem
                  component="a"
                  href="/#gym-district-1"
                  onClick={closeMenu}
                >
                  District 1
                </MenuItem>

                <MenuItem
                  component="a"
                  href="/#gym-district-7"
                  onClick={closeMenu}
                >
                  District 7
                </MenuItem>

                <MenuItem
                  component="a"
                  href="/#gym-thu-duc"
                  onClick={closeMenu}
                >
                  Thu Duc
                </MenuItem>
              </Paper>
            )}
          </Box>
          <Link
            href="/#services"
            color="inherit"
            underline="none"
            sx={{
              '&:hover': {
                color : 'primary.main'
              }
            }}
            onClick={closeMenu}
          >
            Services
          </Link>
          <Link
            component={RouterLink}
            to="/classes"
            color="inherit"
            underline="none"
            onClick={closeMenu}
            sx={{
              '&:hover': {
                color: 'primary.main'
              }
            }}
          >
            Classes
          </Link>
          <Link
            component={RouterLink}
            to="/membership"
            color="inherit"
            underline="none"
            sx={{
              '&:hover': {
                color : 'primary.main'
              }
            }}
            onClick={openMembership}
          >
            Membership
          </Link>
          <Link
            component={RouterLink}
            to="/contact"
            color="inherit"
            underline="none"
            sx={{
              '&:hover': {
                color : 'primary.main'
              }
            }}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </Box>
        <Box sx={{
          display : 'flex',
          alignItems : 'center'
        }}>
          <Button
            component={user ? 'button' : RouterLink}
            to={user ? undefined : '/login'}
            disabled={loading}
            aria-haspopup={user ? 'menu' : undefined}
            aria-controls={accountAnchor ? 'account-menu' : undefined}
            aria-expanded={user ? Boolean(accountAnchor) : undefined}
            variant="outlined"
            color="primary"
            size="small"
            onClick={user ? openAccount : closeMenu}
            sx={{
              textTransform: 'none',
              flexShrink: 0,
              maxWidth: { xs: 88, sm: 150 },
              '&:hover': {
                backgroundColor: 'primary.main',
                color: 'primary.contrastText'
              },
              '&.Mui-focusVisible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: '2px'
              }
            }}
          >
            <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {loading ? 'Loading...' : user ? user.name : 'Login'}
            </Box>
          </Button>

          <Menu
            id="account-menu"
            anchorEl={accountAnchor}
            open={Boolean(accountAnchor)}
            onClose={closeAccount}
          >
            <MenuItem disabled>
              {user?.role === 'admin' ? 'Admin account' : 'Member account'}
            </MenuItem>
            {user?.role === 'admin' && (
              <MenuItem component={RouterLink} to="/admin/sessions" onClick={closeAccount}>
                Manage schedule
              </MenuItem>
            )}
            {user?.role === 'member' && [
              <MenuItem key="membership" component={RouterLink} to="/my-membership" onClick={closeAccount}>
                My membership
              </MenuItem>,
              <MenuItem key="bookings" component={RouterLink} to="/my-bookings" onClick={closeAccount}>
                My bookings
              </MenuItem>
            ]}
            {authError && (
              <Alert severity="error" sx={{ mx: 1, maxWidth: 280 }}>{authError}</Alert>
            )}
            <MenuItem onClick={handleLogout} disabled={loggingOut}>
              {loggingOut ? 'Logging out...' : 'Logout'}
            </MenuItem>
          </Menu>

          <ModeSelector />

          <IconButton
            size="small"
            aria-label="Navigation menu"
            sx={{
              display : { xs: 'inline-flex', lg: 'none' },
              color : 'primary.main'
            }}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuButtonIcon}
          </IconButton>
        </Box>
      </Box>
    </Box>
  )
}

export default Header
