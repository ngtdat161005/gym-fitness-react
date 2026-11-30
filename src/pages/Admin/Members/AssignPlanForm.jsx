import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import { apiFetch } from '../../../api.js'
import { displayDate, planEndDate, vietnamToday } from './memberDates.js'

function AssignPlanForm({ userId, onAssigned }) {
  const plans = useMemberRequest('admin/plans.php')
  const [planId, setPlanId] = useState('')
  const [startDate, setStartDate] = useState(vietnamToday)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const activePlans = (plans.data || []).filter((plan) => plan.status === 'active')
  const selectedPlan = activePlans.find((plan) => plan.id === Number(planId))
  // Preview only. The server calculates the real end date.
  const endDate = selectedPlan ? planEndDate(startDate, selectedPlan.durationMonths) : ''

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving || !selectedPlan) return
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const body = { userId, planId: selectedPlan.id, startDate }
      const data = await apiFetch('admin/assign-membership.php', { method: 'POST', body })
      setSuccess(data.message)
      onAssigned()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  let preview = ''
  if (selectedPlan) {
    const endText = endDate ? 'Ends ' + displayDate(endDate) : 'Choose a valid start date'
    preview = endText + ' · ' + (selectedPlan.canBookClasses ? 'includes group classes' : 'gym only')
  }

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>Assign a plan</Typography>
      {success && <Alert severity="success" onClose={() => setSuccess('')} sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <DataStatus loading={plans.loading} error={plans.error} onRetry={plans.reload}
        empty={Boolean(plans.data) && activePlans.length === 0} emptyMessage="No active plans are available." />

      {activePlans.length > 0 && (
        <Box component="form" onSubmit={handleSubmit}>
          <TextField select label="Plan" value={planId} onChange={(event) => setPlanId(event.target.value)}
            required fullWidth disabled={saving} sx={{ mb: 2 }}>
            {activePlans.map((plan) => (
              <MenuItem key={plan.id} value={plan.id}>{plan.tier} · {plan.durationMonths} months</MenuItem>
            ))}
          </TextField>
          <TextField label="Start date" type="date" value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            required fullWidth disabled={saving} InputLabelProps={{ shrink: true }} />
          {preview && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{preview}</Typography>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button type="submit" variant="contained" disabled={saving || !selectedPlan || !endDate}>
              {saving ? 'Assigning...' : 'Assign plan'}
            </Button>
          </Box>
        </Box>
      )}
    </Paper>
  )
}

export default AssignPlanForm
