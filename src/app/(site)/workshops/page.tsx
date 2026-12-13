
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'
import { TrackStep } from '@/components/site/TrackStep'
import { WorkshopCard } from '@/components/site/WorkshopCard'
import { WorkshopFilters } from '@/components/site/WorkshopFilters'
import config from '@/payload.config'
import {
  filterQuery,
  filterSummary,
  parseFilters,
  type Level,
  type SearchParams,
} from '@/tasks/find-workshop/filters'
import { workshopWhere } from '@/tasks/find-workshop/queries'

export const dynamic = 'force-dynamic'

type Props = {
  searchParams: Promise<SearchParams>
}

const findWorkshops = cache(
  async (topicSlug: string | null, level: Level | null) => {
    const payload = await getPayload({ config })

    const topics = (await payload.find({
      collection: 'topics',
      sort: 'name',
      depth: 0,
      limit: 100,
      joins: false,
    })).docs

    const topic = topicSlug
      ? topics.find((candidate) => candidate.slug === topicSlug)
      : undefined

    const workshops = (await payload.find({
      collection: 'workshops',
      where: workshopWhere(
        { topic: topicSlug, level },
        topic?.id ?? null,
      ),
      sort: 'createdAt',
      depth: 1,
      populate: {
        topics: { name: true, slug: true },
      },
      limit: 100,
    })).docs

    return { topics, topic, workshops }
  },
)

function classSummary(
  level: Level | null,
  topic: string | null,
  count: number,
) {
  return filterSummary(level, topic, count)
    .replace(/\bworkshops\b/gi, 'classes')
    .replace(/\bworkshop\b/gi, 'class')
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { topic, level } = parseFilters(await searchParams)
  const found = await findWorkshops(topic, level)

  let title = 'Group Classes'

  if (found.workshops.length === 0) {
    title = 'No classes match these filters'
  } else if (topic || level) {
    title = classSummary(
      level,
      found.topic?.name ?? null,
      found.workshops.length,
    )
  }

  return {
    title,
    description:
      'Discover yoga, pilates, strength training and mobility classes at PULSE Studio. Find a class that suits your interests and experience.',
  }
}

export default async function WorkshopsPage({
  searchParams,
}: Props) {
  const filters = parseFilters(await searchParams)

  const { topics, topic, workshops } = await findWorkshops(
    filters.topic,
    filters.level,
  )

  const query = filterQuery(filters)

  return (
    <div className="pb-6">

      {(filters.topic || filters.level) && (
        <TrackStep
          key={query}
          event="filter_used"
          once={query}
          props={{
            topic: topic?.slug ?? '',
            level: filters.level ?? '',
          }}
        />
      )}

      <PageTitle
        title="Find your way to move."
        intro="Discover our group classes and make movement part of your routine. Whether you are just getting started or looking for a new challenge, there is a class for you."
      />

      <section
        aria-labelledby="explore-classes"
        className="mb-8 grid gap-3"
      >
        <h2 id="explore-classes" className="text-2xl">
          Explore our group classes
        </h2>

        <p className="max-w-(--container-reading) text-ink-soft">
          From relaxing yoga sessions to energising strength
          classes, discover what works for you. Filter by
          activity or experience level to find your next session.
        </p>
      </section>

      <div className="grid gap-block">

        <WorkshopFilters
          topics={topics}
          filters={filters}
        />

        <section
          id="results"
          aria-labelledby="results-summary"
          className="grid scroll-mt-6 gap-block"
        >

          <div role="status" className="grid gap-2">

            <h2 id="results-summary" className="text-2xl">
              {workshops.length > 0
                ? classSummary(
                    filters.level,
                    topic?.name ?? null,
                    workshops.length,
                  )
                : 'No classes match these filters'}
            </h2>

            {workshops.length === 0 && (
              <p className="max-w-(--container-reading)">
                {filters.topic && !topic
                  ? `This activity is no longer available. `
                  : 'None of our classes matches your selected filters. '}
                Try another activity or level, or explore all classes.
              </p>
            )}

          </div>

          {workshops.length > 0 ? (

            <ul className="grid gap-block lg:grid-cols-2">

              {workshops.map((workshop) => (
                <li key={workshop.id} className="grid">
                  <WorkshopCard
                    workshop={workshop}
                    query={query}
                  />
                </li>
              ))}

            </ul>

          ) : (

            <ButtonLink
              href="/workshops"
              variant="secondary"
              className="w-fit"
            >
              Clear filters
            </ButtonLink>

          )}

        </section>

        <section className="grid gap-4 rounded-frame bg-mint-wash p-6 sm:p-8">

          <h2 className="text-2xl">
            Ready to join us?
          </h2>

          <p>
            Found a class you like? Explore our available
            sessions and reserve your spot at PULSE Studio.
          </p>

          <ButtonLink href="/clinics" className="w-fit">
            Reserve your spot
          </ButtonLink>

        </section>

      </div>
    </div>
  )
}
