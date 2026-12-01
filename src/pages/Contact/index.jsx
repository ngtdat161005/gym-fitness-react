import usePageMeta from '../../hooks/usePageMeta.js'
import pageMeta from '../../data/pageMeta.json'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'

function Contact() {
  usePageMeta(pageMeta.contact.title, pageMeta.contact.description)
  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: 'auto',
        px: 2,
        py: 6
      }}
    >
      <Typography
        component="h1"
        variant="h3"
        sx={{ fontWeight: 'bold', mb: 3 }}
      >
        Contact Us
      </Typography>

      <Typography sx={{ color: 'text.secondary', mb: 4 }}>
        Questions about memberships, activating a plan or joining a group class? Call or email our customer support
        team and we will point you to the right club.
      </Typography>

      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Customer Support
      </Typography>

      <Typography sx={{ mb: 2 }}>
        Phone: +84 000 000 000
      </Typography>

      <Link href="mailto:hello@gymfitness.example">
        hello@gymfitness.example
      </Link>
    </Box>
  )
}

export default Contact