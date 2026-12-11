import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatPrice, formatWhen, imageFrom, levelLabel } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const HOME_IMAGE = 'pulse-studio-hero'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  const workshops = (await payload.find({ collection: 'workshops', sort: 'createdAt', depth: 1, limit: 50 })).docs
  const topics = (await payload.find({ collection: 'topics', sort: 'name', depth: 0, limit: 50 })).docs
  const clinic = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })).docs[0]
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <>
            <ButtonLink href="/workshops" size="lg">
              Explore classes
            </ButtonLink>
            <ButtonLink href={clinic ? `/clinics/${clinic.slug}` : '/clinics'} variant="secondary" size="lg">
              Book a class
            </ButtonLink>
          </>
        }
      />

      <section aria-labelledby="choose" className="grid gap-block">
        <h2 id="choose" className="text-2xl">
          Find your way to move
        </h2>

        <div className="grid gap-block md:grid-cols-2">

          <div className="framed grid content-start gap-4 p-6 offset-purple sm:p-8">
            <Badge tone="purple">Find your balance</Badge>

            <h3 className="text-xl">Explore our classes</h3>

            <p>
              Discover our group classes in a welcoming studio.
              Choose from yoga, pilates and strength training,
              at your own pace.
            </p>

            <ul className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <ButtonLink
                    href={`/workshops?topic=${topic.slug}`}
                    variant="secondary"
                    size="sm"
                    className="min-h-11"
                  >
                    {topic.name}
                  </ButtonLink>
                </li>
              ))}
            </ul>

            <ButtonLink href="/workshops" className="w-fit">
              See all classes
            </ButtonLink>
          </div>

          <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
            <Badge tone="mint">Make time for movement</Badge>

            <h3 className="text-xl">Book a group class</h3>

            {clinic ? (
              <>
                <p className="font-semibold">
                  {clinic.name} · {formatWhen(clinic)}
                </p>

                <p>{clinic.summary}</p>

                <ButtonLink href={`/clinics/${clinic.slug}`} className="w-fit">
                  Reserve your spot
                </ButtonLink>
              </>
            ) : (
              <>
                <p className="font-semibold">
                  New sessions coming soon
                </p>

                <p>
                  Our next group sessions will be available soon.
                  Check back to reserve your spot.
                </p>
              </>
            )}
          </div>

        </div>
      </section>

      <section aria-labelledby="workshops" className="grid gap-block">

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="workshops" className="text-2xl">
            Discover our classes
          </h2>

          <ButtonLink href="/workshops" variant="link">
            View all classes
          </ButtonLink>
        </div>

        <ul className="grid gap-block lg:grid-cols-2">
          {workshops.map((workshop) => (
            <li key={workshop.id} className="grid">
              <FramedCard
                title={workshop.title}
                href={`/workshops/${workshop.slug}`}
                image={imageFrom(workshop.image)}
                accent="purple"
              >
                <Badge tone={workshop.level === 'beginner' ? 'mint' : 'yellow'}>
                  {levelLabel(workshop.level)}
                </Badge>

                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">

                  <dt className="text-ink-soft">When</dt>
                  <dd className="font-semibold">
                    {formatWhen(workshop)}
                  </dd>

                  <dt className="text-ink-soft">Price</dt>
                  <dd className="font-semibold">
                    {formatPrice(workshop.price)}
                  </dd>

                </dl>
              </FramedCard>
            </li>
          ))}
        </ul>

        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}

      </section>
    </div>
  )
}