import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'

function DataStatus({ loading, error, empty = false, emptyMessage = 'No data is available.', onRetry }) {
  if (loading) {
    return (
      <Box role="status" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <CircularProgress size={24} />
        <Typography>Loading data...</Typography>
      </Box>
    )
  }
  if (error) {
    return (
      <Alert severity="error" sx={{ my: 2 }}
        action={onRetry && <Button color="inherit" onClick={onRetry}>Try again</Button>}>
        {error}
      </Alert>
    )
  }
  if (empty) {
    return <Alert severity="info" sx={{ my: 2 }}>{emptyMessage}</Alert>
  }
  return null
}

export default DataStatus
