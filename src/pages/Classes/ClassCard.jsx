import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'

// Ảnh theo danh mục; danh mục khác sẽ không hiện ảnh
const categoryImages = {
  Yoga: 'images/classes/yoga.jpg',
  Strength: 'images/classes/strength.jpg',
  Cardio: 'images/classes/cardio.jpg'
}

function ClassCard({ id, name, category, description }) {
  const image = categoryImages[category]

  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      {image && (
        <Box
          component="img"
          src={import.meta.env.BASE_URL + image}
          alt={name + ' class'}
          loading="lazy"
          sx={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
        />
      )}
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Typography
          sx={{
            color: 'primary.main',
            mb: 1
          }}
        >
          {category}
        </Typography>

        <Typography
          component="h3"
          variant="h5"
          sx={{ fontWeight: 'bold', mb: 2 }}
        >
          {name}
        </Typography>

        <Typography
          sx={{
            color: 'text.secondary',
            mb: 3,
            flexGrow: 1
          }}
        >
          {description}
        </Typography>

        <Button
          component={RouterLink}
          to={`/classes/${id}`}
          variant="outlined"
        >
        View Class & Schedule
        </Button>
      </Box>
    </Paper>
  )
}

export default ClassCard