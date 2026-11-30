import PublicWeeklySchedule from './PublicWeeklySchedule.jsx'
import AdminWeeklySchedule from './AdminWeeklySchedule.jsx'

function WeeklySchedule(props) {
  if (props.admin) return <AdminWeeklySchedule {...props} />
  return <PublicWeeklySchedule {...props} />
}

export default WeeklySchedule
