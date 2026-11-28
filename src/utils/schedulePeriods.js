export const pixelsPerHour = 72

export const schedulePeriods = [
  { id: 'morning', label: 'Morning', start: 420, end: 720 },
  { id: 'afternoon', label: 'Afternoon', start: 720, end: 1080 },
  { id: 'evening', label: 'Evening', start: 1080, end: 1320 }
]

export function timeToMinutes(time) {
  if (!time) return NaN
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function minutesToTime(minutes) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
  const remainder = String(minutes % 60).padStart(2, '0')
  return hours + ':' + remainder
}

export function getSessionEndTime(startTime) {
  const end = timeToMinutes(startTime) + 120
  if (!Number.isFinite(end) || end >= 1440) return ''
  return minutesToTime(end)
}

export function getSessionPeriod(startTime, endTime) {
  const start = timeToMinutes(startTime)
  const end = timeToMinutes(endTime)
  return schedulePeriods.find((period) => {
    return start >= period.start && end <= period.end && start < end
  })
}

export function getSessionLayout(sessions, period) {
  const sorted = [...sessions].sort((first, second) => {
    return timeToMinutes(first.startTime) - timeToMinutes(second.startTime)
  })
  const groups = []
  let group = []
  let groupEnd = 0

  for (const session of sorted) {
    const start = timeToMinutes(session.startTime)
    if (group.length > 0 && start >= groupEnd) {
      groups.push(group)
      group = []
      groupEnd = 0
    }
    group.push(session)
    groupEnd = Math.max(groupEnd, timeToMinutes(session.endTime))
  }
  if (group.length > 0) groups.push(group)

  const positions = []
  for (const overlappingSessions of groups) {
    const laneEnds = []
    const groupPositions = []

    for (const session of overlappingSessions) {
      const start = timeToMinutes(session.startTime)
      const end = timeToMinutes(session.endTime)
      let column = laneEnds.findIndex((laneEnd) => laneEnd <= start)
      if (column === -1) column = laneEnds.length
      laneEnds[column] = end

      groupPositions.push({
        session,
        column,
        top: (start - period.start) * pixelsPerHour / 60,
        height: (end - start) * pixelsPerHour / 60
      })
    }
    for (const position of groupPositions) {
      positions.push({ ...position, columns: laneEnds.length })
    }
  }
  return positions
}
