import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import ScheduleContext from '../../../context/ScheduleContext.js'
import WeeklySchedule from '../../../components/WeeklySchedule/WeeklySchedule.jsx'
import SessionDialog from './SessionDialog.jsx'
import DataContext from '../../../context/DataContext.js'
import { getSessionEndTime, getSessionPeriod } from '../../../utils/schedulePeriods.js'

function AdminSessions() {
  const { classes, trainers, loading, error, reload } = useContext(DataContext)
  const { sessions, saveSession, loading: scheduleLoading, error: scheduleError, reload: reloadSchedule } = useContext(ScheduleContext)
  const [editingSession, setEditingSession] = useState(null)
  const [message, setMessage] = useState('')
  const [slotLocked, setSlotLocked] = useState(false)
  const [calendarView, setCalendarView] = useState({ revision: 0 })

  function addSession(date, startTime, lockSlot = false) {
    setSlotLocked(lockSlot)
    const endTime = getSessionEndTime(startTime)

    setEditingSession({
      id: null,
      classId: classes[0].id,
      trainerId: trainers[0].id,
      facility: '',
      date,
      startTime,
      endTime,
      capacity: 20,
      status: 'scheduled'
    })
  }

  function editSession(session) {
    setSlotLocked(false)
    setEditingSession(session)
  }

  async function handleSave(values, repeatMonth) {
    const result = await saveSession(values, repeatMonth)
    reload()
    setCalendarView((currentView) => ({
      date: result.createdDates?.[0] || values.date,
      periodId: getSessionPeriod(values.startTime, values.endTime).id,
      revision: currentView.revision + 1
    }))
    setEditingSession(null)
    if (values.id === null) {
      setMessage(result.createdCount + ' sessions created, ' + result.skippedCount + ' duplicates skipped.')
    } else {
      setMessage('Schedule updated for ' + values.date + '.')
    }
  }

  if (loading || error || classes.length === 0 || trainers.length === 0) {
    return <DataStatus loading={loading} error={error} onRetry={reload}
      empty={classes.length === 0 || trainers.length === 0}
      emptyMessage="A class and trainer are required before creating sessions." />
  }

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', px: 2, py: 6 }}>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
        Manage Sessions
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 4 }}>
        Select a session to edit it, or add a session to the weekly schedule.
      </Typography>
      {message && <Alert severity="success" onClose={() => setMessage('')} sx={{ mb: 3 }}>{message}</Alert>}
      <WeeklySchedule
        key={calendarView.revision}
        sessions={sessions}
        loading={scheduleLoading}
        error={scheduleError}
        onRetry={reloadSchedule}
        admin
        initialDate={calendarView.date}
        initialPeriodId={calendarView.periodId}
        onSelect={editSession}
        onAdd={addSession}
      />
      {editingSession && (
        <SessionDialog session={editingSession} slotLocked={slotLocked} onClose={() => setEditingSession(null)} onSave={handleSave} />
      )}
    </Box>
  )
}

export default AdminSessions
