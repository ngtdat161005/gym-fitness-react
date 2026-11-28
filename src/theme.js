import { experimental_extendTheme as extendTheme } from '@mui/material/styles'

const theme = extendTheme({
  typography: {
    fontFamily: 'Montserrat, sans-serif'
  },
  trello: {
    appBarHeight: '48px',
    boardBarHeight: '58px'
  },
  colorSchemes: {
    light: {
      palette: {
        membership: {
          surface: '#FFFFFF', hover: '#F5F6F2', line: '#7B8492',
          muted: '#526071', accent: '#526800', check: '#0F766E'
        },
        schedule: {
          surface: '#FFFFFF', board: '#F1F5F9', line: '#CBD5E1', muted: '#475569',
          yogaBg: '#CCFBF1', yogaText: '#134E4A', yogaAccent: '#0F766E',
          strengthBg: '#FEF3C7', strengthText: '#78350F', strengthAccent: '#B45309',
          cardioBg: '#EDE9FE', cardioText: '#4C1D95', cardioAccent: '#7C3AED'
        },
        primary: {
          main: 'hsl(72, 100%, 50%)',
          contrastText: 'hsl(222, 30%, 14%)'
        }
      }
    },
    dark: {
      palette: {
        membership: {
          surface: '#242C3C', hover: '#2C3546', line: '#718096',
          muted: '#B5BFCD', accent: '#D7FF3F', check: '#7EE8C0'
        },
        schedule: {
          surface: '#263449', board: '#192638', line: '#475569', muted: '#CBD5E1',
          yogaBg: '#CCFBF1', yogaText: '#134E4A', yogaAccent: '#0F766E',
          strengthBg: '#FEF3C7', strengthText: '#78350F', strengthAccent: '#B45309',
          cardioBg: '#EDE9FE', cardioText: '#4C1D95', cardioAccent: '#7C3AED'
        },
        primary: {
          main: 'hsl(72, 100%, 50%)',
          contrastText: 'hsl(222, 30%, 14%)'
        },
        background: {
          default: 'hsl(222, 30%, 14%)',
          paper: 'hsl(223, 26%, 17%)'
        },
        text: {
          primary: 'hsl(0, 0%, 95%)',
          secondary: 'hsl(0, 0%, 60%)'
        },
        divider: 'hsla(0, 0%, 0%, 0.2)'
      }
    }
  }
})

export default theme
