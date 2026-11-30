// "Nguyen Van An" -> "NA": first letter of the first and the last word
export function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'

  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return (first + last).toUpperCase()
}

// countLabel(1, 'session') -> "1 session", countLabel(3, 'session') -> "3 sessions"
export function countLabel(count, singular, plural = singular + 's') {
  return count + ' ' + (count === 1 ? singular : plural)
}
