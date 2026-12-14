
import type { Workshop } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatWhen, imageFrom, levelLabel } from '@/lib/format'
import { FramedCard } from './FramedCard'
import { TopicList } from './TopicList'

type WorkshopCardProps = {
  workshop: Workshop
  query?: string
  headingLevel?: 'h2' | 'h3'
}

export function WorkshopCard({
  workshop,
  query = '',
  headingLevel = 'h3',
}: WorkshopCardProps) {
  return (
    <FramedCard
      title={workshop.title}
      href={`/workshops/${workshop.slug}${query}`}
      image={imageFrom(workshop.image)}
      accent="mint"
      headingLevel={headingLevel}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">

        <Badge
          tone={workshop.level === 'beginner' ? 'mint' : 'yellow'}
        >
          {levelLabel(workshop.level)}
        </Badge>

        <span className="text-xl font-bold text-ink">
          {formatPrice(workshop.price)}
        </span>

      </div>

      <p className="leading-relaxed">
        {workshop.summary}
      </p>

      <div className="rounded-control bg-mint-wash p-4">

        <dl className="grid gap-1">
          <dt className="text-sm text-ink-soft">
            Weekly session
          </dt>

          <dd className="font-semibold">
            {formatWhen(workshop)}
          </dd>
        </dl>

      </div>

      <TopicList topics={workshop.topics} />

      <span className="font-semibold text-ink">
        Explore class →
      </span>

    </FramedCard>
  )
}
