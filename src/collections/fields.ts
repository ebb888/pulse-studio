
import type {
  Field,
  NumberFieldSingleValidation,
  TextFieldSingleValidation,
} from 'payload'
import { text } from 'payload/shared'

// Slugs use lowercase letters, digits and hyphens.
export const SLUG_FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/

const slugFormat: TextFieldSingleValidation = (
  value,
  options,
) => {
  if (value && !SLUG_FORMAT.test(value)) {
    return 'Use only lowercase letters, digits and hyphens, for example morning-yoga.'
  }

  return text(value, options)
}

// A unique and URL-friendly identifier.
export const slug: Field = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  validate: slugFormat,

  admin: {
    description:
      'The last part of the web address, for example morning-yoga. Use lowercase letters, digits and hyphens.',
  },
}

// The weekly schedule of a group class.
export const day: Field = {
  name: 'day',
  type: 'select',
  required: true,

  options: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
}

// Session start time in the 24-hour format.
export const startTime: Field = {
  name: 'startTime',
  type: 'text',
  required: true,

  admin: {
    description:
      'Use the 24-hour clock, for example 18:30.',
  },
}

// The price of a session.
export const price: Field = {
  name: 'price',
  type: 'number',
  required: true,
  min: 0,
}

// Session capacity and group sizes count participants.
// Only positive whole numbers are accepted.
export const positiveInteger: NumberFieldSingleValidation = (
  value,
) => {
  if (Number.isInteger(value) && Number(value) > 0) {
    return true
  }

  return 'Enter a whole number of at least 1.'
}
