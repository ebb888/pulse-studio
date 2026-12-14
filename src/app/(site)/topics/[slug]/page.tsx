
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { WorkshopCard } from '@/components/site/WorkshopCard'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

const findTopic = cache(async (slug: string) => {
  const payload = await getPayload({ config })

  const topic = (
    await payload.find({
      collection: 'topics',
      where: {
        slug: { equals: slug },
      },
      depth: 0,
      joins: {
        workshops: {
          sort: 'createdAt',
          limit: 100,
        },
      },
      limit: 1,
    })
  ).docs[0]

  if (!topic) return undefined

  const ids = (topic.workshops?.docs ?? []).map(
    (workshop) =>
      typeof workshop === 'object'
        ? workshop.id
        : workshop,
  )

  const found = ids.length
    ? (
        await payload.find({
          collection: 'workshops',
          where: {
            id: { in: ids },
          },
          depth: 1,
          populate: {
            topics: {
              name: true,
              slug: true,
            },
          },
          limit: ids.length,
        })
      ).docs
    : []

  const workshops = ids.flatMap((id) =>
    found.filter((workshop) => workshop.id === id),
  )

  return { topic, workshops }
})

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const topic = (
    await findTopic((await params).slug)
  )?.topic

  if (!topic) return {}

  return {
    title: `${topic.name} · Group Classes`,
    description: topic.description ?? undefined,
  }
}

export default async function TopicPage({
  params,
}: Props) {
  const found = await findTopic((await params).slug)

  if (!found) notFound()

  const { topic, workshops } = found

  return (
    <div className="pb-6">

      <ParentLink
        href="/workshops"
        label="Group Classes"
        current={topic.name}
      />

      <PageTitle
        title={topic.name}
        intro={topic.description}
        className="mt-3 sm:mt-4"
      />

      <section
        aria-labelledby="topic-workshops"
        className="grid gap-block"
      >

        <div className="grid gap-3">

          <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">
            Discover your movement
          </p>

          <h2
            id="topic-workshops"
            className="text-2xl"
          >
            {workshops.length === 0
              ? 'No classes available for this activity yet'
              : `Explore ${topic.name} classes`}
          </h2>

          {workshops.length > 0 && (
            <p className="text-ink-soft">
              {workshops.length}{' '}
              {workshops.length === 1
                ? 'class'
                : 'classes'}{' '}
              to discover.
            </p>
          )}

          <ButtonLink
            href={`/workshops?topic=${topic.slug}`}
            variant="secondary"
            className="w-fit"
          >
            Filter classes by this activity
          </ButtonLink>

        </div>

        {workshops.length > 0 ? (

          <ul className="grid gap-block lg:grid-cols-2">

            {workshops.map((workshop) => (
              <li
                key={workshop.id}
                className="grid"
              >
                <WorkshopCard workshop={workshop} />
              </li>
            ))}

          </ul>

        ) : (

          <div className="grid gap-4 rounded-frame border border-line bg-mint-wash p-6">

            <p>
              New classes may be added in the future.
              In the meantime, discover our other activities.
            </p>

            <ButtonLink
              href="/workshops"
              className="w-fit"
            >
              Explore all classes
            </ButtonLink>

          </div>

        )}

      </section>

      <section className="mt-10 grid gap-4 rounded-frame bg-mint-wash p-6 sm:p-8">

        <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">
          PULSE Studio
        </p>

        <h2 className="text-2xl">
          Find your balance. Make your move.
        </h2>

        <p>
          Discover our upcoming sessions and reserve
          a moment for yourself.
        </p>

        <ButtonLink
          href="/clinics"
          className="w-fit"
        >
          Reserve your spot
        </ButtonLink>

      </section>

    </div>
  )
}

