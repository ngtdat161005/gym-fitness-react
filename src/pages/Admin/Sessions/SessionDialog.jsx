import { useContext, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { getMonthlySessionDates } from '../../../utils/scheduleDates.js'
import DataContext from '../../../context/DataContext.js'
import facilities from '../../../data/facilities.js'
import {
  schedulePeriods,
  minutesToTime,
  getSessionEndTime,
  getSessionPeriod
} from '../../../utils/schedulePeriods.js'

function SessionDialog({ session, slotLocked = false, onClose, onSave }) {
  const { classes, trainers } = useContext(DataContext)
  const [form, setForm] = useState({ ...session, facility: session.facility || '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [repeatMonth, setRepeatMonth] = useState(session.id === null)
  const [periodId, setPeriodId] = useState(() => {
    return getSessionPeriod(session.startTime, session.endTime)?.id || 'morning'
  })
  const period = schedulePeriods.find((item) => item.id === periodId)
  const endTime = getSessionEndTime(form.startTime)
  const startTimes = []
  for (let minute = period.start; minute + 120 <= period.end; minute += 60) {
    startTimes.push(minutesToTime(minute))
  }
  const monthlyDates = getMonthlySessionDates(form.date, form.startTime)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  function handlePeriodChange(event) {
    const nextPeriod = schedulePeriods.find((item) => item.id === event.target.value)
    setPeriodId(nextPeriod.id)
    setForm({ ...form, startTime: minutesToTime(nextPeriod.start) })
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return

    if (!startTimes.includes(form.startTime)) {
      setError('Choose a whole-hour start time, such as 07:00 or 08:00.')
      return
    }
    if (slotLocked && (form.startTime !== session.startTime || form.date !== session.date)) {
      setError('The date and time must match the selected calendar slot.')
      return
    }
    if (session.id === null && repeatMonth && monthlyDates.length === 0) {
      setError('There are no future sessions for this weekday and time in the selected month.')
      return
    }
    if (session.id === null && !repeatMonth && new Date(form.date + 'T' + form.startTime) <= new Date()) {
      setError('A session cannot be created in the past.')
      return
    }

    if (!facilities.some((facility) => facility.id === form.facility)) {
      setError('Choose a valid gym location.')
      return
    }

    const sessionPeriod = getSessionPeriod(form.startTime, endTime)
    if (!sessionPeriod || sessionPeriod.id !== periodId) {
      setError('The full 2-hour session must stay within the selected time period.')
      return
    }
    if (!Number.isInteger(Number(form.capacity)) || Number(form.capacity) < 1) {
      setError('Capacity must be a positive whole number.')
      return
    }
    if (!classes.some((item) => item.id === Number(form.classId)) ||
        !trainers.some((item) => item.id === Number(form.trainerId))) {
      setError('Choose a valid class and trainer.')
      return
    }

    setSaving(true)
    setError('')
    try {
      await onSave({
        ...form,
        endTime,
        classId: Number(form.classId),
        trainerId: Number(form.trainerId),
        capacity: Number(form.capacity)
      }, repeatMonth)
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="session-dialog-title">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle id="session-dialog-title">
          {session.id === null ? 'Add Session' : 'Edit Session'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {error && <Alert severity="error" role="alert">{error}</Alert>}

            <TextField select label="Class" name="classId" value={form.classId}
              onChange={handleChange} required fullWidth>
              {classes.map((fitnessClass) => (
                <MenuItem key={fitnessClass.id} value={fitnessClass.id}>{fitnessClass.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Trainer" name="trainerId" value={form.trainerId}
              onChange={handleChange} required fullWidth>
              {trainers.map((trainer) => (
                <MenuItem key={trainer.id} value={trainer.id}>{trainer.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Location" name="facility" value={form.facility}
              onChange={handleChange} required fullWidth>
              <MenuItem value="" disabled>Select a location</MenuItem>
              {facilities.map((facility) => (
                <MenuItem key={facility.id} value={facility.id}>{facility.name}</MenuItem>
              ))}
            </TextField>

            <TextField label="Date" name="date" type="date" value={form.date}
              onChange={handleChange} InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: slotLocked }} required fullWidth />

            <TextField select label="Time period" value={periodId} onChange={handlePeriodChange} disabled={slotLocked} fullWidth>
              {schedulePeriods.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.label} ({minutesToTime(item.start)}–{minutesToTime(item.end)})
                </MenuItem>
              ))}
            </TextField>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
              <TextField
                select
                label="Start time"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                disabled={slotLocked}
                required
                fullWidth
              >
                {!startTimes.includes(form.startTime) && (
                  <MenuItem value={form.startTime} disabled>{form.startTime} (current)</MenuItem>
                )}
                {startTimes.map((time) => <MenuItem key={time} value={time}>{time}</MenuItem>)}
              </TextField>
              <TextField
                label="End time"
                type="time"
                disabled
                value={endTime}
                InputLabelProps={{ shrink: true }}
                InputProps={{ readOnly: true }}
                fullWidth
              />
            </Box>

            {session.id === null && (
              <Box>
                <FormControlLabel
                  control={<Checkbox checked={repeatMonth}
                    onChange={(event) => setRepeatMonth(event.target.checked)} />}
                  label="Set schedule for the whole month"
                />
              </Box>
            )}

            <TextField label="Capacity" name="capacity" type="number" value={form.capacity}
              onChange={handleChange} inputProps={{ min: 1, step: 1 }} required fullWidth />

            <TextField select label="Status" name="status" value={form.status}
              onChange={handleChange} required fullWidth>
              <MenuItem value="scheduled">Scheduled</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Saving...' : 'Save Session'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}

export default SessionDialog
