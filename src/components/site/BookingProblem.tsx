
import { Notice } from '@/components/site/Notice'
import type { BookingField, BookingResult } from '@/tasks/book-slot/createBooking'

type Failure = Extract<BookingResult, { ok: false }>

export function BookingProblem({ result }: { result: Failure }) {
  if (result.lost) {
    return (
      <Notice tone="error" label="Not confirmed" role="alert">
        <p className="font-semibold">
          We could not reach the server, so we cannot confirm whether
          your class reservation was saved.
        </p>

        <p>
          Check your internet connection and submit your reservation
          again. You will not be booked twice.
        </p>
      </Notice>
    )
  }

  const errors = Object.entries(result.errors ?? {}) as [
    BookingField,
    string,
  ][]

  const slotOnly =
    errors.length === 1 &&
    errors[0][0] === 'timeSlot' &&
    errors[0][1] === result.message

  return (
    <Notice tone="error" label="Not saved" role="alert">
      <p className="font-semibold">
        {slotOnly
          ? 'Your reservation was not saved.'
          : result.message}
      </p>

      {errors.length > 0 && (
        <ul className="grid list-disc gap-1 pl-5">
          {errors.map(([field, message]) => (
            <li key={field}>
              <a href={`#${field}`}>{message}</a>
            </li>
          ))}
        </ul>
      )}
    </Notice>
  )
}
