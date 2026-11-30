import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import Divider from '@mui/material/Divider'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined'

function Footer() {
  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        mt: 6,
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: 2,
          py: 6
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)'
            },
            gap: 4
          }}
        >
          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{ fontWeight: 'bold', mb: 2 }}
            >
              Explore
            </Typography>

            <Box
              component="nav"
              aria-label="Footer navigation"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 1.5
              }}
            >
              <Link
                component={RouterLink}
                to={{ pathname: '/', hash: '#about' }}
                color="inherit"
                underline="hover"
              >
                About Us
              </Link>

              <Link
                component={RouterLink}
                to={{ pathname: '/', hash: '#services' }}
                color="inherit"
                underline="hover"
              >
                Our Services
              </Link>

              <Link component={RouterLink} to="/membership" color="inherit" underline="hover">
                Membership
              </Link>
            </Box>
          </Box>

          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{ fontWeight: 'bold', mb: 2 }}
            >
              Our Locations
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
                color: 'text.secondary'
              }}
            >
              <Typography>Gym Fitness — District 1</Typography>
              <Typography>Gym Fitness — District 7</Typography>
              <Typography>Gym Fitness — Thu Duc</Typography>
            </Box>
          </Box>

          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{ fontWeight: 'bold', mb: 2 }}
            >
              Customer Support
            </Typography>

            <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
              Hotline: +84 000 000 000
            </Typography>

            <Link
              href="mailto:hello@gymfitness.example"
              color="inherit"
              underline="hover"
              sx={{ overflowWrap: 'anywhere' }}
            >
              hello@gymfitness.example
            </Link>
          </Box>

          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{ fontWeight: 'bold', mb: 2 }}
            >
              Connect With Us
            </Typography>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                component="a"
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Instagram"
                sx={{ color: 'primary.main' }}
              >
                <InstagramIcon />
              </IconButton>

              <IconButton
                component="a"
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Facebook"
                sx={{ color: 'primary.main' }}
              >
                <FacebookIcon />
              </IconButton>

              <IconButton
                component="a"
                href="mailto:hello@gymfitness.example"
                aria-label="Send email"
                sx={{ color: 'primary.main' }}
              >
                <EmailOutlinedIcon />
              </IconButton>
            </Box>
          </Box>

        </Box>

        <Divider sx={{ my: 4 }} />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '2fr 1fr'
            },
            gap: 4,
            alignItems: 'start'
          }}
        >
          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{
                fontWeight: 'bold',
                textTransform: 'uppercase',
                mb: 2
              }}
            >
              Gym Fitness Company
            </Typography>

            <Box
              component="address"
              sx={{
                fontStyle: 'normal',
                color: 'text.secondary',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 1.5
              }}
            >
              <Typography>
                Head Office: Floor 5, Fitness Building,
                123 Example Street, District 1, Ho Chi Minh City, Vietnam.
              </Typography>

              <Typography>
                Phone: +84 000 000 000
              </Typography>

              <Link
                href="mailto:hello@gymfitness.example"
                color="inherit"
                underline="hover"
                sx={{ overflowWrap: 'anywhere' }}
              >
                Email: hello@gymfitness.example
              </Link>
            </Box>
          </Box>

          <Box>
            <Typography
              component="h2"
              variant="h6"
              sx={{ fontWeight: 'bold', mb: 2 }}
            >
              Certification
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                p: 2,
                border: '1px solid',
                borderColor: 'primary.main',
                borderRadius: 1
              }}
            >
              <WorkspacePremiumOutlinedIcon
                sx={{
                  fontSize: 48,
                  color: 'primary.main'
                }}
              />

              <Box>
                <Typography sx={{ fontWeight: 'bold' }}>
                  Fitness Service Standard
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary' }}
                >
                  Demonstration certificate
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary' }}
        >
          © {new Date().getFullYear()} Gym Fitness.
          Student project. Contact details and certification are fictional.
        </Typography>
      </Box>
    </Box>
  )
}

export default Footer