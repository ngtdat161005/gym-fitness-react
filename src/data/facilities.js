const facilities = [
  { id: 'district-1', name: 'Gym Fitness — District 1' },
  { id: 'district-7', name: 'Gym Fitness — District 7' },
  { id: 'thu-duc', name: 'Gym Fitness — Thu Duc' }
]

export function getFacilityName(id) {
  return facilities.find((facility) => facility.id === id)?.name || 'To be confirmed'
}

export default facilities
