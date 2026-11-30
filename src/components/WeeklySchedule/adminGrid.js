import { schedulePeriods } from '../../utils/schedulePeriods.js'

// The admin timetable shows the whole day, 07:00 to 22:00, on one grid.
export const DAY_START = 7 * 60
export const DAY_END = 22 * 60
export const HOUR_HEIGHT = 48
export const DAY_HEIGHT = (DAY_END - DAY_START) / 60 * HOUR_HEIGHT + 16
export const SESSION_MINUTES = 120

// 420, 480, ..., 1320 (07:00, 08:00, ..., 22:00)
export const DAY_HOURS = []
for (let minute = DAY_START; minute <= DAY_END; minute += 60) {
  DAY_HOURS.push(minute)
}

// A session may start at a whole hour only if all 2 hours fit inside one period
export const ALLOWED_START_MINUTES = DAY_HOURS.filter((minute) => {
  return schedulePeriods.some((period) => {
    return minute >= period.start && minute + SESSION_MINUTES <= period.end
  })
})

export function minutesToPixels(minutes) {
  return (minutes - DAY_START) * HOUR_HEIGHT / 60
}
