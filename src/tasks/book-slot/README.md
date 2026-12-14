
# Task 2: Reserve a group class

## User goal

A visitor wants to reserve a group class at PULSE Studio.

The visitor opens the Reservations page, selects an available
session, chooses the corresponding group class, enters a name
and email address, and submits the reservation.

After a successful reservation, a confirmation page displays
the booking details. Fully booked sessions cannot be reserved.

## User journey

1. Open Reservations from the main navigation.
2. Open the group class reservation schedule.
3. Review the class prices and session information.
4. Select an available time slot.
5. Choose the corresponding group class.
6. Enter fictional contact details.
7. Submit the reservation.
8. View the booking confirmation.

## Where it lives

| File | Purpose |
| --- | --- |
| `src/app/(site)/clinics/[slug]/page.tsx` | Displays session information, prices, availability and the reservation form. |
| `src/components/site/BookingForm.tsx` | Contains the reservation form and group class selection. |
| `src/components/site/BookingSubmitButton.tsx` | Handles the submission button and loading state. |
| `src/components/site/BookingProblem.tsx` | Displays reservation errors. |
| `src/components/site/SlotPicker.tsx` | Displays upcoming sessions and remaining places. |
| `src/tasks/book-slot/typedValues.ts` | Preserves entered values when a reservation cannot be completed. |
| `src/tasks/book-slot/saveBooking.ts` | Handles form submission and redirects to the confirmation page. |
| `src/tasks/book-slot/createBooking.ts` | Validates and saves the reservation. |
| `src/tasks/book-slot/capacity.ts` | Prevents reservations from exceeding session capacity. |
| `src/tasks/book-slot/places.ts` | Defines the collection and fields used for capacity checking. |
| `src/tasks/book-slot/guards.ts` | Provides spam protection and rate limiting. |
| `src/tasks/book-slot/receipt.ts` | Creates a signed confirmation link. |
| `src/app/(site)/clinics/[slug]/booked/page.tsx` | Displays the reservation confirmation. |
| `src/app/(site)/clinics/[slug]/error.tsx` | Displays an error state when the page cannot be loaded. |

## Content model

The reservation task uses the following collections:

- `workshops`: group classes, prices and class information.
- `clinics`: reservation schedules.
- `timeSlots`: individual sessions and their capacities.
- `bookings`: saved reservations.

Each session belongs to a reservation schedule and can be
linked to a group class.

Each reservation is linked to its selected session and
group class.

The existing internal collection names are retained for
compatibility with the original project and database.

## Group class selection

PULSE Studio offers four group classes:

- Morning Yoga
- Pilates Flow
- Full Body Strength
- Mobility & Stretch

The available group class choices depend on the selected
session. The server validates that the selected group class
matches the selected time slot.

Class names, prices, schedules and capacities are managed
through Payload CMS.

## Reservation validation

The reservation process retains the original protection
mechanisms.

### Form validation

The submitted information is checked before a reservation
is saved.

Required information includes the visitor's name, email
address, selected session and selected group class.

An optional note can also be submitted.

Invalid or missing information produces a clear error
message.

### Availability and capacity

Only upcoming sessions are offered.

The remaining places are calculated using the session
capacity and existing reservations.

Fully booked sessions cannot be reserved.

The capacity check also protects against two visitors
attempting to reserve the final available place at the
same time.

### Duplicate reservations

Each form contains a unique request ID.

If the same request is submitted again, the existing
reservation can be returned instead of creating a
duplicate booking.

### Spam protection

The original hidden trap field and rate-limiting
mechanisms are retained.

The website limits repeated submissions and stores
a hashed address temporarily for rate limiting.

## Confirmation

A successful reservation opens a confirmation page.

The confirmation displays the reserved session and
selected group class.

The confirmation URL uses a signed receipt to protect
private reservation information.

The original confirmation notice is retained:

> Your booking is saved. This is a practice project:
> use made-up details; no one will contact you.

## Privacy

PULSE Studio is a fictional educational website.

Visitors must use fictional personal information.

Names and email addresses are not displayed in public
session lists.

Public pages display remaining availability without
revealing individual reservation records.

Editors can manage reservations through Payload CMS.

## Accessibility

The reservation task uses labelled form fields, native
radio buttons and clear submission controls.

Unavailable sessions are indicated as full.

Error messages explain when a reservation cannot be
completed.

The responsive layout supports desktop and mobile
devices.

Keyboard navigation and mobile usability must be
checked during final testing.

## Testing

The reservation task should be tested for:

- Successful reservation of an available session.
- Correct group class selection.
- Rejection of a group class that does not match the session.
- Missing or invalid contact details.
- Fully booked sessions.
- Accurate remaining capacity.
- Duplicate submissions.
- Reservation confirmation.
- Keyboard navigation.
- Mobile usability.
- Protection of private reservation information.

Use fictional contact details for all test reservations.

Remove test reservations from the appropriate test
environment after testing.

## Adaptation from the starter project

The original repair clinic task has been adapted into
a group class reservation system for PULSE Studio.

The user-facing terminology, visual design, session
information and group class selection have been updated.

The existing database relationships, capacity checks,
spam protection and confirmation mechanisms are retained.

The original repair collection remains internally for
compatibility, but bicycle repairs are not part of the
PULSE Studio visitor experience.
