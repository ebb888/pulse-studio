import type { BookingValues } from './createBooking'

export function typedValues(formData: FormData): BookingValues {
  const text = (name: string) => String(formData.get(name) ?? '')

  return {
    timeSlot: text('timeSlot'),
    workshop: text('workshop'),
    name: text('name'),
    email: text('email'),
    note: text('note'),
    repairs: formData.getAll('repairs').map(String),
  }
}