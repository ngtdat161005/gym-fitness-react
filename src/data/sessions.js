import { formatDate } from '../utils/scheduleDates.js'
import { getWeekday } from '../utils/monthlySchedule.js'

const weeklyClasses = [
  { weekday: 0, classId: 1, trainerId: 1, startTime: '07:00', endTime: '09:00', capacity: 20 },
  { weekday: 1, classId: 2, trainerId: 2, startTime: '09:00', endTime: '11:00', capacity: 16 },
  { weekday: 2, classId: 3, trainerId: 3, startTime: '16:00', endTime: '18:00', capacity: 24 },
  { weekday: 3, classId: 1, trainerId: 1, startTime: '07:30', endTime: '09:30', capacity: 20 },
  { weekday: 4, classId: 2, trainerId: 2, startTime: '18:00', endTime: '20:00', capacity: 16 },
  { weekday: 5, classId: 1, trainerId: 1, startTime: '09:00', endTime: '11:00', capacity: 20 },
  { weekday: 6, classId: 3, trainerId: 3, startTime: '09:00', endTime: '11:00', capacity: 24 }
]

// Frontend sample data: dated sessions following the same weekly pattern.
const today = new Date()
const sessions = []

for (let monthOffset = 0; monthOffset < 2; monthOffset++) {
  const year = today.getFullYear()
  const month = today.getMonth() + monthOffset
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  for (let day = 1; day <= daysInMonth; day++) {
    const date = formatDate(new Date(year, month, day))
    const weeklyClass = weeklyClasses.find((item) => item.weekday === getWeekday(date))
    sessions.push({
      id: sessions.length + 1,
      classId: weeklyClass.classId,
      trainerId: weeklyClass.trainerId,
      date,
      startTime: weeklyClass.startTime,
      endTime: weeklyClass.endTime,
      capacity: weeklyClass.capacity,
      status: 'scheduled'
    })
  }
}

export default sessions
