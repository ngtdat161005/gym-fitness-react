import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

function Hero() {
  return (
    <Box
      component="section"
      id="home"
      sx={{
        scrollMarginTop: (theme) => theme.trello.appBarHeight,
        minHeight : '100vh',
        paddingTop : (theme) => theme.trello.appBarHeight,
        display : 'flex',
        flexDirection : 'column',
        justifyContent : 'center',
        position: 'relative',
        isolation: 'isolate'
      }}
    >
      {/* Ảnh nền + lớp phủ tối để chữ dễ đọc. */}
      <Box component="img"
        src={import.meta.env.BASE_URL + 'images/hero.jpg'}
        alt="Member walking on a treadmill beside the gym windows"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -2 }}
      />
      <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, zIndex: -1,
        background: 'linear-gradient(180deg, hsla(222, 30%, 14%, 0.35), hsla(222, 30%, 14%, 0.95))' }} />
      <Typography
        component="h1"
        sx={{
          fontSize : '17vw',
          fontWeight : 700,
          lineHeight : 'normal',
          textTransform : 'uppercase',
          textAlign : 'center',
          color : 'transparent',
          background : (theme) =>
            `linear-gradient(${theme.palette.primary.main}, transparent)`,
          backgroundClip : 'text'
        }}
      >
        Fitness
      </Typography>
      <Box
        sx={{
          textAlign: 'center',
          mt: 3
        }}
      >
        <Typography
          sx={{
            maxWidth: 600,
            mx: 'auto',
            mb: 3,
            color: 'hsl(0, 0%, 85%)'
          }}
        >
          Three gyms across Ho Chi Minh City, small group classes led by our trainers, and memberships that fit how
          often you train. Choose Diamond or VIP for online group-class booking.
        </Typography>

        <Button
          component="a"
          href="#pricing"
          variant="contained"
          size="large"
        >
          Explore Memberships
        </Button>
      </Box>
    </Box>
  )
}

export default Hero
