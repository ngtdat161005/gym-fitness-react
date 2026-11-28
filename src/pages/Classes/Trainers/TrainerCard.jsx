import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'

function TrainerCard({ trainer, reverse = false }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {
          xs: 'column',
          md: reverse ? 'row-reverse' : 'row'
        },
        alignItems: 'center',
        gap: 4
      }}
    >
      <Avatar
        variant="rounded"
        src={trainer.image ? import.meta.env.BASE_URL + trainer.image : undefined}
        alt={trainer.name}
        sx={{
          width: {
            xs: '100%',
            md: '45%'
          },
          height: 320,
          backgroundColor: 'background.paper',
          color: 'text.secondary',
          borderRadius: 2
        }}
      >
        <PersonOutlineIcon sx={{ fontSize: 100 }} />
      </Avatar>

      <Box sx={{ flex: 1, width: '100%' }}>
        <Typography
          component="h3"
          variant="h4"
          sx={{ fontWeight: 'bold', mb: 1 }}
        >
          {trainer.name}
        </Typography>

        <Typography sx={{ fontWeight: 'bold', mb: 2 }}>
          {trainer.specialty}
        </Typography>

        <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
          {trainer.biography}
        </Typography>
        <Typography sx={{ mt: 2, fontWeight: 'bold' }}>
          Classes taught: {trainer.classes.length > 0 ? trainer.classes.join(', ') : 'No classes currently assigned.'}
        </Typography>
      </Box>
    </Box>
  )
}

export default TrainerCard