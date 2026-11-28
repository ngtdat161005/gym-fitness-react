export function getWeekday(dateString) {
  const date = new Date(dateString + 'T12:00:00')
  return (date.getDay() + 6) % 7
}

export function groupMonthlySessions(sessions, month) {
  const groups = []
  const scheduled = sessions.filter((session) => {
    return session.status === 'scheduled' && session.date.slice(0, 7) === month
  })

  scheduled.sort((first, second) => first.date.localeCompare(second.date))
  scheduled.forEach((session) => {
    const weekday = getWeekday(session.date)
    const group = groups.find((item) => {
      return item.weekday === weekday && item.classId === session.classId &&
        item.trainerId === session.trainerId && item.startTime === session.startTime &&
        item.endTime === session.endTime && item.facility === session.facility
    })

    if (group) {
      group.occurrences.push(session)
    } else {
      groups.push({ ...session, weekday, occurrences: [session] })
    }
  })

  return groups
}

export function getMonthLabel(month) {
  return new Date(month + '-01T12:00:00').toLocaleDateString('en-GB', {
    month: 'long', year: 'numeric'
  })
}
