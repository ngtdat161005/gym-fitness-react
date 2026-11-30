// "2026-11-29" -> "29/11/2026"
export function displayDate(value) {
  if (!value) return '—'
  return new Date(value + 'T12:00:00').toLocaleDateString('en-GB')
}

// "2026-11-29 14:39:00" -> "29/11/2026 14:39"
export function displayDateTime(value) {
  if (!value) return '—'
  return displayDate(value.slice(0, 10)) + ' ' + value.slice(11, 16)
}

// Today's date in Vietnam as "YYYY-MM-DD", whatever the computer's time zone is
export function vietnamToday() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
}

// Same result as MySQL DATE_ADD(startDate, INTERVAL months MONTH):
// 2026-11-30 + 3 months = 2027-02-28 (February has no 30th, so it uses the last day)
export function planEndDate(startDate, months) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return ''
  const date = new Date(startDate + 'T12:00:00')
  if (Number.isNaN(date.getTime())) return ''

  const day = date.getDate()
  date.setDate(1)
  date.setMonth(date.getMonth() + months)
  const lastDayOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, lastDayOfMonth))

  const month = String(date.getMonth() + 1).padStart(2, '0')
  const dayOfMonth = String(date.getDate()).padStart(2, '0')
  return date.getFullYear() + '-' + month + '-' + dayOfMonth
}
