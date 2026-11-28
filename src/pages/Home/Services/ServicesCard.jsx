import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

function ServiceCard({ Icon, title, description }) {
  return (
    <Box
      sx={{
        backgroundColor: 'background.paper',
        p: 3,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'transparent',
        transition: 'border-color 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main'
        }
      }}
    >
      <Icon
        sx={{
          fontSize: 48,
          color: 'primary.main',
          mb: 2
        }}
      />

      <Typography
        component="h3"
        variant="h6"
        sx={{ mb: 1 }}
      >
        {title}
      </Typography>

      <Typography sx={{ color: 'text.secondary' }}>
        {description}
      </Typography>
    </Box>
  )
}

export default ServiceCard