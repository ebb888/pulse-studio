
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { TopicList } from '@/components/site/TopicList'
import { Badge } from '@/components/ui/badge'
import {
  formatPrice,
  formatWhen,
  imageFrom,
  levelLabel,
} from '@/lib/format'
import config from '@/payload.config'
import {
  filterQuery,
  parseFilters,
  type SearchParams,
} from '@/tasks/find-workshop/filters'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<SearchParams>
}

const findWorkshop = cache(async (slug: string) => {
  const payload = await getPayload({ config })

  const found = await payload.find({
    collection: 'workshops',
    where: { slug: { equals: slug } },
    depth: 1,
    populate: {
      topics: { name: true, slug: true },
    },
    limit: 1,
  })

  return found.docs[0]
})

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const workshop = await findWorkshop((await params).slug)

  if (!workshop) return {}

  return {
    title: workshop.title,
    description: workshop.summary,
  }
}

export default async function WorkshopPage({
  params,
  searchParams,
}: Props) {
  const workshop = await findWorkshop((await params).slug)

  if (!workshop) notFound()

  const filters = parseFilters(await searchParams)
  const back = `/workshops${filterQuery(filters)}`

  const payload = await getPayload({ config })

  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
  })

  return (
    <article className="pb-6">

      <ParentLink
        href={back}
        label="Group Classes"
        current={workshop.title}
      />

      <PageTitle
        title={workshop.title}
        intro={workshop.summary}
        image={imageFrom(workshop.image)}
        className="mt-3 sm:mt-4"
      >
        <Badge
          tone={workshop.level === 'beginner' ? 'mint' : 'yellow'}
        >
          {levelLabel(workshop.level)}
        </Badge>
      </PageTitle>

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">

        <section
          aria-labelledby="facts"
          className="grid gap-5 rounded-frame border border-line bg-mint-wash p-6 lg:col-start-2 lg:row-start-1"
        >

          <h2 id="facts" className="text-xl">
            Session details
          </h2>

          <div className="border-b border-line pb-4">
            <p className="text-sm text-ink-soft">
              Price per session
            </p>

            <p className="text-4xl font-black">
              {formatPrice(workshop.price)}
            </p>
          </div>

          <dl className="grid gap-4">

            <div>
              <dt className="text-sm text-ink-soft">
                Experience level
              </dt>
              <dd className="font-semibold">
                {levelLabel(workshop.level)}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-ink-soft">
                Weekly session
              </dt>
              <dd className="font-semibold">
                {formatWhen(workshop)}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-ink-soft">
                Group size
              </dt>
              <dd className="font-semibold">
                {`Maximum ${workshop.groupSize} participants`}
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

          </dl>

          <ButtonLink href="/clinics">
            Reserve your spot
          </ButtonLink>

          {facts.pricingRule && (
            <Notice>
              <p>{facts.pricingRule}</p>
            </Notice>
          )}

        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">

          {workshop.description && (
            <section
              aria-labelledby="about-class"
              className="grid gap-3"
            >

              <h2 id="about-class" className="text-2xl">
                About this class
              </h2>

              <div className="rich-text">
                <RichText
                  data={workshop.description}
                  disableContainer
                />
              </div>

            </section>
          )}

          <section
            aria-labelledby="prepare"
            className="grid gap-4 rounded-frame border border-line p-6"
          >

            <h2 id="prepare" className="text-2xl">
              Get ready for your session
            </h2>

            <p>
              Make yourself comfortable and enjoy moving
              at your own pace.
            </p>

            <ul className="grid list-disc gap-2 pl-5">
              <li>Wear comfortable sportswear.</li>
              <li>Bring a bottle of water.</li>
              <li>Arrive a few minutes before your class.</li>
              <li>Let your instructor know if you have any questions.</li>
            </ul>

          </section>

          <section className="grid gap-3">

            <h2 className="text-2xl">
              Related activities
            </h2>

            <TopicList topics={workshop.topics} />

          </section>

          <section className="grid gap-4 rounded-frame bg-mint-wash p-6 sm:p-8">

            <h2 className="text-2xl">
              Make time for yourself.
            </h2>

            <p>
              Ready to join us? Discover our available
              sessions and reserve your next class at
              PULSE Studio.
            </p>

            <ButtonLink href="/clinics" className="w-fit">
              Reserve your spot
            </ButtonLink>

          </section>

          <ButtonLink
            href={back}
            variant="secondary"
            className="w-fit"
          >
            {filters.topic || filters.level
              ? 'Back to filtered classes'
              : 'Explore all classes'}
          </ButtonLink>

        </div>

      </div>

    </article>
  )
}
