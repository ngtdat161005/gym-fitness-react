export function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return year + '-' + month + '-' + day
}

export function addDays(dateString, count) {
  const date = new Date(dateString + 'T12:00:00')
  date.setDate(date.getDate() + count)
  return formatDate(date)
}

export function getWeekStart(dateString = formatDate(new Date())) {
  const date = new Date(dateString + 'T12:00:00')
  const daysSinceMonday = (date.getDay() + 6) % 7
  return addDays(dateString, -daysSinceMonday)
}

export function getMonthlySessionDates(dateString, startTime, now = new Date()) {
  const selectedDate = new Date(dateString + 'T12:00:00')
  if (Number.isNaN(selectedDate.getTime())) return []

  const month = selectedDate.getMonth()
  const weekday = selectedDate.getDay()
  const date = new Date(selectedDate.getFullYear(), month, 1, 12)
  const dates = []

  while (date.getMonth() === month) {
    const value = formatDate(date)
    if (date.getDay() === weekday && new Date(value + 'T' + startTime) > now) {
      dates.push(value)
    }
    date.setDate(date.getDate() + 1)
  }
  return dates
}
