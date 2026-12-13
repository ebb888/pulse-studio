
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const CLINIC_IMAGE = 'pulse-studio-hero'

export const metadata: Metadata = {
  title: 'Reservations',
  description: 'Explore our group classes and reserve your next session at PULSE Studio.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })

  const clinics = (await payload.find({
    collection: 'clinics',
    sort: '-createdAt',
    depth: 0,
    limit: 20,
  })).docs

  const picture = (await payload.find({
    collection: 'media',
    where: {
      filename: { contains: CLINIC_IMAGE },
    },
    limit: 1,
  })).docs[0]

  return (
    <div className="pb-6">

      <PageTitle
        title="Make time for movement."
        intro="Find a moment that works for you. Explore our group classes, choose your session and reserve your spot at PULSE Studio."
        image={imageFrom(picture)}
      />

      <section
        aria-labelledby="how-it-works"
        className="mb-10 grid gap-5"
      >
        <h2 id="how-it-works" className="text-2xl">
          How it works
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-frame border border-line bg-mint-wash p-6">
            <span className="text-3xl font-black">01</span>
            <h3 className="mt-3 text-xl font-bold">
              Find your class
            </h3>
            <p className="mt-2">
              Explore yoga, pilates, strength training and mobility.
            </p>
          </div>

          <div className="rounded-frame border border-line bg-mint-wash p-6">
            <span className="text-3xl font-black">02</span>
            <h3 className="mt-3 text-xl font-bold">
              Choose your session
            </h3>
            <p className="mt-2">
              Select an available time that fits your schedule.
            </p>
          </div>

          <div className="rounded-frame border border-line bg-mint-wash p-6">
            <span className="text-3xl font-black">03</span>
            <h3 className="mt-3 text-xl font-bold">
              Reserve your spot
            </h3>
            <p className="mt-2">
              Complete your reservation and get ready for your class.
            </p>
          </div>

        </div>
      </section>

      <section
        aria-labelledby="reservations"
        className="grid gap-5"
      >
        <h2 id="reservations" className="text-2xl">
          Book your next session
        </h2>

        {clinics.length === 0 ? (

          <Notice
            tone="warning"
            label="Coming soon"
            className="max-w-3xl"
          >
            <p className="font-heading text-xl font-extrabold">
              New sessions are coming soon.
            </p>

            <p>
              Reservations are not available at the moment.
              In the meantime, discover our group classes.
            </p>

            <ButtonLink
              href="/workshops"
              variant="secondary"
              className="mt-2 w-fit"
            >
              Explore group classes
            </ButtonLink>
          </Notice>

        ) : (

          <ul className="grid max-w-3xl gap-block">

            {clinics.map((clinic) => (

              <li key={clinic.id} className="grid">

                <FramedCard
                  title={clinic.name}
                  href={`/clinics/${clinic.slug}`}
                  accent="mint"
                  headingLevel="h3"
                >

                  <p className="font-semibold">
                    Sessions throughout the week
                  </p>

                  <p>{clinic.summary}</p>

                  <ButtonLink
                    href={`/clinics/${clinic.slug}`}
                    className="w-fit"
                  >
                    Reserve your spot
                  </ButtonLink>

                </FramedCard>

              </li>

            ))}

          </ul>

        )}

      </section>

    </div>
  )
}
