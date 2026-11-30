import { useContext, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import ListSubheader from '@mui/material/ListSubheader'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { getMonthlySessionDates } from '../../../utils/scheduleDates.js'
import { schedulePeriods, minutesToTime, getSessionEndTime } from '../../../utils/schedulePeriods.js'
import DataContext from '../../../context/DataContext.js'
import facilities from '../../../data/facilities.js'
import CancelSessionDialog from './CancelSessionDialog.jsx'

// Start times grouped by period. A 2-hour session must fit inside one period,
// so the last start time of the morning (07:00-12:00) is 10:00.
const validStartTimes = []
const startTimeOptions = []
for (const period of schedulePeriods) {
  startTimeOptions.push(<ListSubheader key={period.id}>{period.label}</ListSubheader>)
  for (let minute = period.start; minute + 120 <= period.end; minute += 60) {
    const time = minutesToTime(minute)
    validStartTimes.push(time)
    startTimeOptions.push(<MenuItem key={time} value={time}>{time}</MenuItem>)
  }
}

function isValidFacility(id) {
  return facilities.some((facility) => facility.id === id)
}

// Returns an error message, or '' when the form can be sent to the server.
// The server checks the same rules again.
function validateSession({ form, session, slotLocked, repeatMonth, bookedCount, classes, trainers }) {
  const isNew = session.id === null
  const minimumCapacity = Math.max(1, bookedCount)

  if (!validStartTimes.includes(form.startTime)) {
    return 'Choose a valid whole-hour start time.'
  }
  if (slotLocked && (form.startTime !== session.startTime || form.date !== session.date)) {
    return 'The date and time must match the selected calendar slot.'
  }
  if (isNew && repeatMonth && getMonthlySessionDates(form.date, form.startTime).length === 0) {
    return 'There are no future sessions for this weekday and time in the selected month.'
  }
  if (isNew && !repeatMonth && new Date(form.date + 'T' + form.startTime) <= new Date()) {
    return 'A session cannot be created in the past.'
  }
  if (!isValidFacility(form.facility)) {
    return 'Choose a gym location.'
  }
  const capacity = Number(form.capacity)
  if (!Number.isInteger(capacity) || capacity < minimumCapacity) {
    return 'Capacity must be a whole number of at least ' + minimumCapacity + '.'
  }
  const classExists = classes.some((item) => item.id === Number(form.classId))
  const trainerExists = trainers.some((item) => item.id === Number(form.trainerId))
  if (!classExists || !trainerExists) {
    return 'Choose a valid class and trainer.'
  }
  return ''
}

function SessionDialog({ session, slotLocked = false, onClose, onSave }) {
  const { classes, trainers } = useContext(DataContext)
  const [form, setForm] = useState({ ...session, facility: session.facility || '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [repeatMonth, setRepeatMonth] = useState(session.id === null)
  const [confirmingCancel, setConfirmingCancel] = useState(false)

  const isNew = session.id === null
  const isCancelled = session.status === 'cancelled'
  const bookedCount = session.bookedCount || 0
  const endTime = getSessionEndTime(form.startTime)
  const weekday = new Date(form.date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long' })

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  async function save(values, repeat) {
    if (saving) return
    setSaving(true)
    setError('')
    try {
      await onSave(values, repeat)
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const message = validateSession({ form, session, slotLocked, repeatMonth, bookedCount, classes, trainers })
    if (message) {
      setError(message)
      return
    }
    await save({
      ...form,
      endTime,
      classId: Number(form.classId),
      trainerId: Number(form.trainerId),
      capacity: Number(form.capacity)
    }, repeatMonth)
  }

  // Cancel and restore only change the status. The rest of the saved session stays the same.
  async function changeStatus() {
    setConfirmingCancel(false)
    const status = isCancelled ? 'scheduled' : 'cancelled'
    await save({ ...session, status }, false)
  }

  function handleStatusButton() {
    if (!isValidFacility(session.facility)) {
      setError('Choose a gym location and save the session before changing its status.')
      return
    }
    if (isCancelled) {
      changeStatus()
    } else {
      setConfirmingCancel(true)
    }
  }

  return (
    <>
      <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm"
        aria-labelledby="session-dialog-title">
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle id="session-dialog-title">{isNew ? 'Add session' : 'Edit session'}</DialogTitle>
          <DialogContent>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box sx={{ display: 'grid', gap: 3, pt: 1 }}>
              <TextField select label="Class" name="classId" value={form.classId}
                onChange={handleChange} required disabled={saving}>
                {classes.map((item) => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}
              </TextField>

              <TextField select label="Trainer" name="trainerId" value={form.trainerId}
                onChange={handleChange} required disabled={saving}>
                {trainers.map((item) => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}
              </TextField>

              <TextField select label="Location" name="facility" value={form.facility}
                onChange={handleChange} required disabled={saving}>
                <MenuItem value="" disabled>Select a location</MenuItem>
                {facilities.map((item) => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}
              </TextField>

              <TextField label="Date" name="date" type="date" value={form.date}
                onChange={handleChange} required disabled={saving}
                InputLabelProps={{ shrink: true }} InputProps={{ readOnly: slotLocked }} />

              <TextField select label="Start time" name="startTime" value={form.startTime}
                onChange={handleChange} required disabled={saving || slotLocked}
                helperText={'Ends ' + endTime + ' (2 hours)'}>
                {!validStartTimes.includes(form.startTime) && (
                  <MenuItem value={form.startTime} disabled>{form.startTime} (current)</MenuItem>
                )}
                {startTimeOptions}
              </TextField>

              {isNew && (
                <FormControlLabel
                  label={'Repeat every ' + weekday + ' until end of month'}
                  control={
                    <Checkbox checked={repeatMonth} disabled={saving}
                      onChange={(event) => setRepeatMonth(event.target.checked)} />
                  }
                />
              )}

              <TextField label="Capacity" name="capacity" type="number" value={form.capacity}
                onChange={handleChange} required disabled={saving}
                inputProps={{ min: Math.max(1, bookedCount), step: 1 }}
                helperText={bookedCount > 0 ? 'At least ' + bookedCount + ' (already booked)' : undefined} />

              {!isNew && (
                <Button component={RouterLink} to={'/admin/classes?tab=bookings&sessionId=' + session.id}
                  disabled={saving} sx={{ justifySelf: 'start' }}>
                  View bookings ({bookedCount})
                </Button>
              )}
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 3, flexWrap: 'wrap', gap: 1 }}>
            {!isNew && (
              <Button color={isCancelled ? 'primary' : 'error'} onClick={handleStatusButton}
                disabled={saving} sx={{ mr: 'auto' }}>
                {isCancelled ? 'Restore session' : 'Cancel session'}
              </Button>
            )}
            <Button onClick={onClose} disabled={saving}>Close</Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? 'Saving...' : 'Save session'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <CancelSessionDialog
        open={confirmingCancel}
        bookedCount={bookedCount}
        saving={saving}
        onKeep={() => setConfirmingCancel(false)}
        onConfirm={changeStatus}
      />
    </>
  )
}

export default SessionDialog
