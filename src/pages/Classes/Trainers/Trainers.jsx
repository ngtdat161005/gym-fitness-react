import { useContext } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import DataContext from '../../../context/DataContext.js'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import TrainerCard from './TrainerCard.jsx'

function Trainers() {
  const { trainers } = useContext(DataContext)
  return (
    <Box component="section" sx={{ mt: 6 }}>
      <Typography
        component="h2"
        variant="h4"
        sx={{ fontWeight: 'bold', mb: 4 }}
      >
        Meet Our Trainers
      </Typography>

      <DataStatus empty={trainers.length === 0} emptyMessage="No trainers are available." />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {trainers.map((trainer, index) => (
          <TrainerCard
            key={trainer.id}
            trainer={trainer}
            reverse={index % 2 !== 0}
          />
        ))}
      </Box>
    </Box>
  )
}

export default Trainers