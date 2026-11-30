import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import WeeklySchedule from '../../../components/WeeklySchedule/WeeklySchedule.jsx'
import ScheduleContext from '../../../context/ScheduleContext.js'
import DataContext from '../../../context/DataContext.js'
import { getSessionEndTime } from '../../../utils/schedulePeriods.js'
import { countLabel } from '../../../utils/text.js'
import { displayDate } from '../Members/memberDates.js'
import SessionDialog from './SessionDialog.jsx'

function getSavedMessage(oldSession, values, result) {
  if (oldSession.id === null) {
    let message = countLabel(result.createdCount, 'session') + ' created'
    if (result.skippedCount > 0) {
      message += ', ' + countLabel(result.skippedCount, 'duplicate') + ' skipped'
    }
    return message + '.'
  }
  if (oldSession.status !== values.status) {
    return values.status === 'cancelled' ? 'Session cancelled.' : 'Session restored.'
  }
  return 'Session on ' + displayDate(values.date) + ' updated.'
}

function AdminSessions() {
  const { classes, trainers, loading, error, reload } = useContext(DataContext)
  const schedule = useContext(ScheduleContext)
  const [editingSession, setEditingSession] = useState(null)
  const [slotLocked, setSlotLocked] = useState(false)
  const [message, setMessage] = useState('')
  // Changing "key" re-creates the timetable so it jumps to the week that was just saved
  const [calendarView, setCalendarView] = useState({ date: undefined, revision: 0 })

  function addSession(date, startTime, lockSlot = false) {
    setSlotLocked(lockSlot)
    setEditingSession({
      id: null,
      classId: classes[0].id,
      trainerId: trainers[0].id,
      facility: '',
      date,
      startTime,
      endTime: getSessionEndTime(startTime),
      capacity: 20,
      status: 'scheduled'
    })
  }

  function editSession(session) {
    setSlotLocked(false)
    setEditingSession(session)
  }

  async function handleSave(values, repeatMonth) {
    const result = await schedule.saveSession(values, repeatMonth)
    reload()
    setMessage(getSavedMessage(editingSession, values, result))
    setCalendarView((current) => ({
      date: result.createdDates?.[0] || values.date,
      revision: current.revision + 1
    }))
    setEditingSession(null)
  }

  if (loading || error || classes.length === 0 || trainers.length === 0) {
    return (
      <DataStatus
        loading={loading}
        error={error}
        onRetry={reload}
        empty={classes.length === 0 || trainers.length === 0}
        emptyMessage="A class and trainer are required before creating sessions."
      />
    )
  }

  return (
    <Box>
      {message && <Alert severity="success" onClose={() => setMessage('')} sx={{ mb: 3 }}>{message}</Alert>}
      <WeeklySchedule
        key={calendarView.revision}
        admin
        sessions={schedule.sessions}
        loading={schedule.loading}
        error={schedule.error}
        onRetry={schedule.reload}
        initialDate={calendarView.date}
        onSelect={editSession}
        onAdd={addSession}
      />
      {editingSession && (
        <SessionDialog
          session={editingSession}
          slotLocked={slotLocked}
          onClose={() => setEditingSession(null)}
          onSave={handleSave}
        />
      )}
    </Box>
  )
}

export default AdminSessions
