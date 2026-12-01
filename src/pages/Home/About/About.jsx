import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import Button from '@mui/material/Button'
import GroupsIcon from '@mui/icons-material/Groups'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'

function About() {
  return (
    <>
      <Box
        component="section"
        id="about"
        sx={{
          maxWidth : '1200px',
          margin : '0 auto',
          padding : '30px 20px',
          scrollMarginTop : (theme) => theme.trello.appBarHeight
        }}
      >
        <Box sx={{
          display : 'grid',
          gridTemplateColumns : { xs: '1fr', md: '1fr 1fr' },
          gap : '40px',
          alignItems : 'center'
        }}>
          <Box
            component="img"
            src={import.meta.env.BASE_URL + 'images/about.jpg'}
            alt="Member training on a stair climber machine"
            loading="lazy"
            sx={{
              width : '100%',
              height : { xs: 260, md: 400 },
              objectFit : 'cover',
              borderRadius : 2
            }}
          />
          <Box>
            <Typography
              component="h2"
              variant="h4"
              sx={{
                color : 'primary.main',
                fontWeight : 700,
                marginBottom : '16px'
              }}
            >
          Your Fitness Journey Starts Here
            </Typography>

            <Typography
              component="p"
              sx={{
                color : 'text.secondary',
                lineHeight : 2
              }}
            >
          Train at our clubs in District 1, District 7 and Thu Duc. Every membership includes all three locations,
          with cardio machines, strength equipment and free weights.
            </Typography>
            <Typography
              component="p"
              sx={{
                color : 'text.secondary',
                lineHeight : 2
              }}
            >
          An active Diamond or VIP plan also includes trainer-led Yoga, Strength and Cardio classes. Each session
          lasts two hours; choose your date and book online before you arrive.
            </Typography>
            <Button
              component="a"
              href="#pricing"
              variant="contained"
              color="primary"
              disableElevation
              sx={{
                marginTop : '20px',
                textTransform : 'none'
              }}
            >
          Join Now
            </Button>
          </Box>
        </Box>
        <Box sx={{
          display : 'grid',
          gridTemplateColumns : {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap : '20px',
          marginTop : '30px'
        }}>
          <Box sx={{
            display : 'flex',
            alignItems : 'center',
            gap : '10px',
            padding : '20px',
            backgroundColor : 'background.paper'
          }}>
            <FitnessCenterIcon sx={{ color : 'primary.main' }} />

            <Typography component="span">
              Specialist trainers
            </Typography>
          </Box>
          <Box sx={{
            display : 'flex',
            alignItems : 'center',
            gap : '10px',
            padding : '20px',
            backgroundColor : 'background.paper'
          }}>
            <GroupsIcon sx={{ color : 'primary.main' }} />

            <Typography component="span">
              Yoga, Strength & Cardio classes
            </Typography>
          </Box>
          <Box sx={{
            display : 'flex',
            alignItems : 'center',
            gap : '10px',
            padding : '20px',
            backgroundColor : 'background.paper'
          }}>
            <EmojiEventsIcon sx={{ color : 'primary.main' }} />

            <Typography component="span">
              6 plans, quarterly or yearly
            </Typography>
          </Box>
          <Box sx={{
            display : 'flex',
            alignItems : 'center',
            gap : '10px',
            padding : '20px',
            backgroundColor : 'background.paper'
          }}>
            <ChatBubbleOutlineIcon sx={{ color : 'primary.main' }} />

            <Typography component="span">
              Book and cancel online
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default About
