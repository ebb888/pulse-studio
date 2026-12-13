
import type { Topic } from '@/payload-types'
import { cn } from '@/lib/utils'
import { ButtonLink } from './ButtonLink'

type TopicLike =
  | number
  | Pick<Topic, 'id' | 'name' | 'slug'>

export const topicHref = (slug: string) =>
  `/topics/${slug}`

export function TopicList({
  topics,
  className,
}: {
  topics?: TopicLike[] | null
  className?: string
}) {
  const shown = (topics ?? []).filter(
    (topic): topic is Pick<Topic, 'id' | 'name' | 'slug'> =>
      typeof topic === 'object',
  )

  if (shown.length === 0) return null

  return (
    <div className={cn('grid gap-3', className)}>

      <span className="text-sm font-medium text-ink-soft">
        {shown.length === 1 ? 'Activity' : 'Activities'}
      </span>

      <ul className="flex flex-wrap gap-2">

        {shown.map((topic) => (

          <li key={topic.id}>

            <ButtonLink
              href={topicHref(topic.slug)}
              variant="secondary"
              size="sm"
              className="min-h-11 rounded-full"
            >
              {topic.name}
            </ButtonLink>

          </li>

        ))}

      </ul>

    </div>
  )
}
