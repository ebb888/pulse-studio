
import type { CollectionConfig } from 'payload'
import {
  editorsOnlyField,
  isEditor,
  publicContent,
} from '../access'
import {
  preventCapacityReduction,
  preventDependentDeletion,
  requireExistingRelation,
} from '../lib/modelIntegrity'
import { SITE_TIME_ZONE } from '../lib/format'
import { positiveInteger } from './fields'

// Format session times in the Brussels time zone.
export function brusselsTime(
  startsAt: string | Date | null | undefined,
): string {
  const date = new Date(startsAt ?? Number.NaN)

  if (Number.isNaN(date.getTime())) {
    return 'Time slot'
  }

  return new Intl.DateTimeFormat('en-GB', {
    timeZone: SITE_TIME_ZONE,
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

// A bookable group class session at PULSE Studio.
export const TimeSlots: CollectionConfig = {
  slug: 'timeSlots',

  admin: {
    useAsTitle: 'startsAt',
    defaultColumns: [
      'label',
      'workshop',
      'clinic',
      'places',
    ],
  },

  access: publicContent,

  hooks: {
    beforeDelete: [
      preventDependentDeletion(
        'bookings',
        'timeSlot',
        'This session still has reservations. Open Bookings and move each reservation to another session or delete it before deleting this session.',
      ),
    ],

    beforeChange: [
      requireExistingRelation(
        'clinic',
        'clinics',
        'This reservation schedule no longer exists. Choose another schedule.',
      ),
      preventCapacityReduction,
    ],

    afterRead: [
      ({ doc, req }) => {
        // Reservation details are private.
        // Only editors may access the bookings list.
        if (!isEditor({ req })) {
          delete doc.bookings
        }

        return doc
      },
    ],
  },

  fields: [
    {
      name: 'clinic',
      label: 'Reservation schedule',
      type: 'relationship',
      relationTo: 'clinics',
      required: true,
    },

    {
      name: 'workshop',
      label: 'Group class',
      type: 'relationship',
      relationTo: 'workshops',
      required: false,
    },

    {
      name: 'startsAt',
      label: 'Session start',
      type: 'date',
      required: true,

      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'd MMM yyyy, HH:mm',
          timeFormat: 'HH:mm',
        },
      },
    },

    {
      name: 'places',
      label: 'Session capacity',
      type: 'number',
      required: true,
      defaultValue: 2,
      min: 1,
      validate: positiveInteger,

      admin: {
        description:
          'The maximum number of participants who can reserve this session. Set the capacity according to the selected group class.',
      },
    },

    {
      name: 'label',
      label: 'When (Brussels time)',
      type: 'text',
      virtual: true,

      admin: {
        hidden: true,
      },

      hooks: {
        afterRead: [
          ({ siblingData }) =>
            brusselsTime(siblingData.startsAt),
        ],
      },
    },

    {
      name: 'bookings',
      label: 'Reservations',
      type: 'join',
      collection: 'bookings',
      on: 'timeSlot',

      access: {
        read: editorsOnlyField,
      },
    },
  ],
}
