import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'

function FacilityCard({ id, title, location, description, mapUrl, image, imageAlt }) {
  return (
    <Box
      id={id}
      sx={{
        scrollMarginTop: (theme) => theme.trello.appBarHeight,
        backgroundColor: 'background.paper',
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <Box
        component="img"
        src={import.meta.env.BASE_URL + image}
        alt={imageAlt}
        loading="lazy"
        sx={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
      />

      <Box sx={{ p: 3 }}>
        <LocationOnOutlinedIcon
          sx={{
            fontSize: 32,
            color: 'primary.main',
            mb: 1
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
          {location}
        </Typography>

        <Typography
          sx={{
            color: 'text.secondary',
            mb: 3
          }}
        >
          {description}
        </Typography>

        <Button
          component="a"
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
        >
        Open in Google Maps
        </Button>
      </Box>
    </Box>
  )
}

export default FacilityCard