
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import {
  formatPrice,
  formatSlotTime,
  imageFrom,
} from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const CLINIC_IMAGE = 'pulse-studio-hero'

type Props = {
  params: Promise<{ slug: string }>
}

const findClinic = cache(async (slug: string) => {
  const payload = await getPayload({ config })

  const found = await payload.find({
    collection: 'clinics',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    joins: false,
  })

  return found.docs[0]
})

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const clinic = await findClinic((await params).slug)

  if (!clinic) return {}

  return {
    title: clinic.name,
    description: clinic.summary,
  }
}

export default async function ClinicPage({ params }: Props) {
  const clinic = await findClinic((await params).slug)

  if (!clinic) notFound()

  const payload = await getPayload({ config })

  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: {
      clinic: { equals: clinic.id },
      startsAt: {
        greater_than: new Date().toISOString(),
      },
    },
    sort: 'startsAt',
    depth: 0,
    limit: 100,
    joins: false,
  })

  const booked = upcoming.docs.length === 0
    ? { docs: [] }
    : await payload.find({
        collection: 'bookings',
        where: {
          timeSlot: {
            in: upcoming.docs.map((slot) => slot.id),
          },
        },
        select: { timeSlot: true },
        depth: 0,
        pagination: false,
        overrideAccess: true,
      })

  const taken = new Map<number, number>()

  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }

  const slots = upcoming.docs.map((slot) => ({
    id: slot.id,
    label: formatSlotTime(slot.startsAt),
    placesLeft: Math.max(
      0,
      slot.places - (taken.get(slot.id) ?? 0),
    ),
    workshopId: typeof slot.workshop === 'number'
      ? slot.workshop
      : slot.workshop?.id,
  }))

  const allFull =
    slots.length > 0 &&
    slots.every((slot) => slot.placesLeft === 0)

  const repairs = (await payload.find({
    collection: 'repairs',
    sort: 'createdAt',
    depth: 0,
    limit: 50,
  })).docs

  const workshops = (await payload.find({
    collection: 'workshops',
    sort: 'createdAt',
    depth: 0,
    limit: 50,
  })).docs

  const picture = (await payload.find({
    collection: 'media',
    where: {
      filename: { contains: CLINIC_IMAGE },
    },
    limit: 1,
  })).docs[0]

  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
  })

  const member = membersAreaOn()
    ? await signedInMember(payload, await headers())
    : null

  return (
    <article className="pb-6">

      <ParentLink
        href="/clinics"
        label="Reservations"
        current={clinic.name}
      />

      <PageTitle
        title="Your next session starts here."
        intro="Make time for movement. Choose an available session and reserve your spot at PULSE Studio."
        image={imageFrom(picture)}
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">

        <aside
          aria-labelledby="facts"
          className="grid gap-5 rounded-frame border border-line bg-mint-wash p-6 lg:col-start-2 lg:row-start-1"
        >

          <h2 id="facts" className="text-xl">
            Good to know
          </h2>

          <dl className="grid gap-4">

            <div>
              <dt className="text-sm text-ink-soft">
                Schedule
              </dt>

              <dd className="font-semibold">
                Choose from our upcoming sessions.
              </dd>
            </div>

            {facts.place && (
              <div>
                <dt className="text-sm text-ink-soft">
                  Location
                </dt>

                <dd className="font-semibold [overflow-wrap:anywhere]">
                  {facts.place}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-sm text-ink-soft">
                Available sessions
              </dt>

              <dd className="text-3xl font-black">
                {slots.filter((slot) => slot.placesLeft > 0).length}
              </dd>
            </div>

          </dl>

          <div className="grid gap-2 border-t border-line pt-4">

            <h3 className="font-bold">
              Before your class
            </h3>

            <p>
              Wear comfortable sportswear, bring water and
              arrive a few minutes before your session.
            </p>

          </div>

          <ButtonLink
            href="/workshops"
            variant="secondary"
          >
            Explore group classes
          </ButtonLink>

        </aside>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">

          <section aria-labelledby="about" className="grid gap-3">

            <h2 id="about" className="text-2xl">
              Move with us
            </h2>

            <p className="max-w-(--container-reading)">
              {clinic.summary}
            </p>

          </section>

          {workshops.length > 0 && (

            <section
              aria-labelledby="prices"
              className="grid gap-4"
            >

              <h2 id="prices" className="text-2xl">
                Class prices
              </h2>

              <ul className="grid gap-3 sm:grid-cols-2">

                {workshops.map((workshop) => (

                  <li
                    key={workshop.id}
                    className="grid gap-3 rounded-frame border border-line bg-mint-wash p-5"
                  >

                    <span className="font-semibold">
                      {workshop.title}
                    </span>

                    <span className="text-3xl font-black">
                      {formatPrice(workshop.price)}
                    </span>

                    <span className="text-sm text-ink-soft">
                      Per session
                    </span>

                  </li>

                ))}

              </ul>

              {facts.pricingRule && (
                <p className="text-ink-soft">
                  {facts.pricingRule}
                </p>
              )}

            </section>

          )}

          <section
            aria-labelledby="book"
            className="grid gap-5 rounded-frame border border-line bg-mint-wash p-5 sm:p-8"
          >

            <div className="grid gap-2">

              <h2 id="book" className="text-2xl">
                Reserve your spot
              </h2>

              <p className="text-ink-soft">
                Select an available time, choose your group
                class and complete your reservation.
              </p>

            </div>

            {slots.length === 0 ? (

              <Notice tone="warning" label="No sessions yet">

                <p>
                  There are no upcoming sessions available.
                  Check back soon.
                </p>

              </Notice>

            ) : allFull ? (

              <Notice tone="warning" label="Fully booked">

                <p className="font-semibold">
                  All available sessions are fully booked.
                </p>

                <p>
                  Check back later or explore our other classes.
                </p>

                <ButtonLink
                  href="/workshops"
                  variant="secondary"
                  className="mt-2 w-fit"
                >
                  Explore classes
                </ButtonLink>

              </Notice>

            ) : (

              <BookingForm
                clinic={clinic.slug}
                slots={slots}
                requestId={randomUUID()}
                workshops={workshops.map(({ id, title, price }) => ({
                  id,
                  title,
                  price,
                }))}
                repairs={repairs.map(({ id, name, price }) => ({
                  id,
                  name,
                  price,
                }))}
                member={member && {
                  name: member.name ?? '',
                  email: member.email,
                }}
              />

            )}

          </section>

        </div>

      </div>

    </article>
  )
}
