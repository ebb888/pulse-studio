
export const SITE_NAME = 'PULSE Studio'

export const SITE_TITLE = {
  default: SITE_NAME,
  template: `%s · ${SITE_NAME}`,
}

export const CAMPUS_CYCLE = {
  place: 'PULSE Studio, Ghent',
  email: 'hello@pulsestudio.example',

  workshops: [
    {
      title: 'Morning Yoga',
      slug: 'morning-yoga',
      level: 'beginner',
      day: 'Tuesday',
      startTime: '09:00',
      endTime: '10:00',
      price: 12,
      groupSize: 12,
      topics: ['yoga', 'mobility'],
    },
    {
      title: 'Pilates Flow',
      slug: 'pilates-flow',
      level: 'beginner',
      day: 'Wednesday',
      startTime: '18:00',
      endTime: '19:00',
      price: 15,
      groupSize: 10,
      topics: ['pilates', 'mobility'],
    },
    {
      title: 'Full Body Strength',
      slug: 'full-body-strength',
      level: 'intermediate',
      day: 'Thursday',
      startTime: '18:30',
      endTime: '19:30',
      price: 18,
      groupSize: 10,
      topics: ['strength-training'],
    },
    {
      title: 'Mobility & Stretch',
      slug: 'mobility-stretch',
      level: 'beginner',
      day: 'Saturday',
      startTime: '10:00',
      endTime: '11:00',
      price: 12,
      groupSize: 12,
      topics: ['mobility', 'yoga'],
    },
  ],

  topics: [
    {
      name: 'Yoga',
      slug: 'yoga',
      description:
        'Discover mindful movement, breathing and balance through guided yoga sessions.',
    },
    {
      name: 'Pilates',
      slug: 'pilates',
      description:
        'Explore controlled movements with a focus on stability, coordination and core strength.',
    },
    {
      name: 'Strength training',
      slug: 'strength-training',
      description:
        'Build strength and confidence through guided exercises in a supportive environment.',
    },
    {
      name: 'Mobility',
      slug: 'mobility',
      description:
        'Explore gentle movements and stretches to improve mobility and flexibility.',
    },
  ],

  repairs: [] as { name: string; price: number }[],

  groupSize: 12,

  pricingRule:
    'All prices include instructor guidance and the equipment needed for your session.',

  clinicDefaults: {
    day: 'Saturday',
    startTime: '09:00',
    endTime: '17:00',
    slotMinutes: 60,
    placesPerSlot: 12,
    slotTimes: ['09:00', '10:00', '13:00', '17:00'],
  },
} as const

export const MADE_UP_DATA_NOTICE =
  'This is a practice project: use made-up details; no one will contact you.'

export const BOOKING_CONFIRMATION =
  `Your booking is saved. ${MADE_UP_DATA_NOTICE}`

export type CampusCycleWorkshop =
  (typeof CAMPUS_CYCLE.workshops)[number]
