
import type { Topic } from '@/payload-types'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { levelLabel } from '@/lib/format'
import { LEVELS, type Filters } from '@/tasks/find-workshop/filters'
import { ButtonLink } from './ButtonLink'

type WorkshopFiltersProps = {
  topics: Pick<Topic, 'id' | 'name' | 'slug'>[]
  filters: Pick<Filters, 'topic' | 'level'>
}

export function WorkshopFilters({
  topics,
  filters,
}: WorkshopFiltersProps) {
  const filtered = Boolean(filters.topic || filters.level)

  return (
    <form
      method="get"
      action="/workshops#results"
      aria-label="Filter group classes"
      className="grid gap-5 rounded-panel border border-line bg-mint-wash p-6 sm:p-8"
    >

      <div className="grid gap-2">
        <h2 className="text-xl font-bold">
          Find your class
        </h2>

        <p className="text-ink-soft">
          Choose an activity and experience level that suit you.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-end">

        <div className="grid gap-2">
          <Label htmlFor="filter-topic">
            Activity
          </Label>

          <NativeSelect
            id="filter-topic"
            name="topic"
            defaultValue={filters.topic ?? ''}
          >
            <NativeSelectOption value="">
              All activities
            </NativeSelectOption>

            {topics.map((topic) => (
              <NativeSelectOption
                key={topic.id}
                value={topic.slug}
              >
                {topic.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="filter-level">
            Experience level
          </Label>

          <NativeSelect
            id="filter-level"
            name="level"
            defaultValue={filters.level ?? ''}
          >
            <NativeSelectOption value="">
              All levels
            </NativeSelectOption>

            {LEVELS.map((level) => (
              <NativeSelectOption
                key={level}
                value={level}
              >
                {levelLabel(level)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          <Button type="submit">
            Find classes
          </Button>

          {filtered && (
            <ButtonLink
              href="/workshops"
              variant="secondary"
            >
              Clear filters
            </ButtonLink>
          )}

        </div>

      </div>

    </form>
  )
}
