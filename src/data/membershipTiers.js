const gymBenefits = [
  'Gym access at all 3 locations',
  'Cardio, strength equipment and free weights',
  'Access during club opening hours',
  'Day-use locker, showers and drinking water'
]

const diamondBenefits = [
  ...gymBenefits,
  'Group classes included — booking required',
  '1 towel set on loan per visit',
  '1 bottled water per training day',
  'Free motorcycle parking'
]

const membershipTiers = [
  {
    name: 'Gold',
    description: 'Gym essentials',
    benefits: gymBenefits,
    note: 'Group classes are not included.'
  },
  {
    name: 'Diamond',
    description: 'Gym & group classes',
    benefits: diamondBenefits,
    note: 'Classes follow the published schedule and require a booking.'
  },
  {
    name: 'VIP',
    description: 'Private gym & wellness',
    benefits: [
      ...diamondBenefits,
      'VIP-only private gym area',
      'Dry sauna and steam room',
      'VIP changing room and relaxation area'
    ],
    note: 'The private gym is a shared training area reserved for VIP members.'
  }
]

export default membershipTiers
