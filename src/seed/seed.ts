
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { CollectionSlug, Payload, Where } from 'payload'
import {
  CAMPUS_CYCLE,
  MADE_UP_DATA_NOTICE,
  type CampusCycleWorkshop,
} from '../content/campus-cycle'
import { PlainError } from '../lib/plainError'
import { richText } from './richText'

export const ADD_EXAMPLE_CONTENT = true

const IMAGES_FOLDER = fileURLToPath(
  new URL('./images/', import.meta.url),
)

const IMAGES = [
  {
    filename: 'morning-yoga.jpg',
    alt: 'Yoga mats and blocks in a warmly lit studio.',
  },
  {
    filename: 'pilates-flow.jpg',
    alt: 'Exercise mats in a bright, minimalist studio.',
  },
  {
    filename: 'full-body-strength.jpg',
    alt: 'A rack of dumbbells in a fitness studio.',
  },
  {
    filename: 'mobility-stretch.jpg',
    alt: 'Rows of exercise mats in an empty studio.',
  },
  {
    filename: 'pulse-studio-hero.jpg',
    alt: 'Modern pilates studio with reformer machines and natural light.',
  },
] as const

const SUMMARIES: Record<
  CampusCycleWorkshop['slug'],
  string
> = {
  'morning-yoga':
    'Start your morning with gentle movement, stretching and mindful breathing.',

  'pilates-flow':
    'Discover controlled movements that support stability, coordination and core strength.',

  'full-body-strength':
    'Build strength and confidence through guided full-body exercises.',

  'mobility-stretch':
    'Enjoy gentle movements and stretches that support mobility and flexibility.',
}

const DESCRIPTIONS: Record<
  CampusCycleWorkshop['slug'],
  string[]
> = {
  'morning-yoga': [
    'Start your day with a guided yoga session focused on gentle movement, balance and breathing.',
    'Take time to connect with your body and explore movements at your own pace.',
  ],

  'pilates-flow': [
    'Explore a series of controlled movements that focus on stability, coordination and core strength.',
    'Your instructor guides you through each exercise and offers variations where needed.',
  ],

  'full-body-strength': [
    'Discover a variety of guided strength exercises in a supportive group environment.',
    'Focus on controlled movement, good technique and building confidence at your own pace.',
  ],

  'mobility-stretch': [
    'Enjoy a guided session focused on gentle stretching and comfortable movement.',
    'Explore exercises that support flexibility and mobility while taking time to relax.',
  ],
}

function workshopDescription(
  workshop: CampusCycleWorkshop,
) {
  return richText(
    DESCRIPTIONS[workshop.slug].map(
      (paragraph) => ({ paragraph }),
    ),
  )
}

export const PAGES = [
  {
    title: 'Find your way to move.',
    slug: 'home',
    intro:
      'Discover a welcoming space for movement, strength and balance. Explore our group classes and make time for yourself at PULSE Studio.',
  },

  {
    title: 'About PULSE Studio',
    slug: 'about',
    intro:
      'A welcoming space where movement, strength and balance come together.',

    body: richText([
      {
        paragraph:
          'PULSE Studio is a fictional boutique fitness studio in Ghent, created to make movement accessible and enjoyable.',
      },
      {
        heading: 'Our philosophy',
      },
      {
        paragraph:
          'We believe movement should feel welcoming, enjoyable and personal. Everyone is encouraged to participate at their own pace.',
      },
      {
        heading: 'Our group classes',
      },
      {
        paragraph:
          'Discover yoga, pilates, strength training and mobility sessions. Each class has its own schedule, experience level and price.',
      },
      {
        paragraph: [
          'Explore our ',
          {
            text: 'group classes',
            url: '/workshops',
          },
          ' to find a session that suits you.',
        ],
      },
      {
        heading: 'Reserve your spot',
      },
      {
        paragraph: [
          'Visit our ',
          {
            text: 'Reservations page',
            url: '/clinics',
          },
          ' to discover upcoming sessions.',
        ],
      },
      {
        heading: 'Where to find us',
      },
      {
        paragraph: [
          'Visit our ',
          {
            text: 'Contact page',
            url: '/contact',
          },
          ' for more information.',
        ],
      },
      {
        heading: 'A fictional studio',
      },
      {
        paragraph:
          'PULSE Studio is a practice website created for the course Building better websites.',
      },
    ]),
  },

  {
    title: 'Contact',
    slug: 'contact',
    intro:
      'Have a question about our group classes or reservations? Find our contact information here.',

    body: richText([
      {
        heading: 'Get in touch',
      },
      {
        paragraph:
          'For information about our classes, experience levels or reservations, use the contact details provided on this page.',
      },
      {
        paragraph:
          'PULSE Studio is a fictional practice project. The email address ends in .example and cannot receive real messages.',
      },
    ]),
  },

  {
    title: 'Privacy',
    slug: 'privacy',
    intro:
      'What this website stores, why it is stored and who can access it.',

    body: richText([
      {
        heading: 'What the reservation form saves',
      },
      {
        paragraph:
          'When you reserve a session, the website saves your name, email address, selected time slot, selected group class and any optional note you provide. This information is used to record your reservation.',
      },
      {
        heading: 'Who can see it',
      },
      {
        paragraph:
          "Only the website's editors can access reservation records through the admin area. Members can also see their own reservations if the members area is enabled.",
      },
      {
        heading: 'How long it is kept',
      },
      {
        paragraph:
          'Reservation information is stored until an editor deletes it.',
      },
      {
        heading: 'Stopping spam',
      },
      {
        paragraph:
          'When you submit a form, the website keeps a scrambled code made from your internet (IP) address for one hour to prevent repeated submissions. The address itself is not stored.',
      },
      {
        heading: 'Cookies',
      },
      {
        paragraph:
          'The website uses login cookies for signed-in users and cookies that remember the appearance of the admin area.',
      },
      {
        heading: 'A practice project',
      },
      {
        paragraph: MADE_UP_DATA_NOTICE,
      },
    ]),
  },
]

export const NO_BLOB_STORE_MESSAGE =
  'Images cannot be stored: this Vercel project has no Blob store connected. In Vercel: Storage → Create Storage → Blob (Public), connect it to Production only, with its read-write token (Settings → Environment Variables then lists BLOB_READ_WRITE_TOKEN), then Redeploy.'

export type SeedResult = {
  created: number
  skipped: number
}

function idOf(
  ids: Map<string, number>,
  key: string,
): number {
  const id = ids.get(key)

  if (id === undefined) {
    throw new PlainError(
      `The seed has no record called "${key}": check src/content/campus-cycle.ts.`,
    )
  }

  return id
}

function imageOf(
  ids: Map<string, number>,
  workshop: CampusCycleWorkshop,
): number {
  const id = ids.get(`${workshop.slug}.jpg`)

  if (id === undefined) {
    throw new PlainError(
      `The class "${workshop.slug}" has no photo. Add ${workshop.slug}.jpg to src/seed/images and to IMAGES.`,
    )
  }

  return id
}

function sameImage(
  stored: string | null | undefined,
  wanted: string,
): boolean {
  if (!stored) return false

  const { name, ext } = path.parse(wanted)

  const escape = (text: string) =>
    text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  return new RegExp(
    `^${escape(name)}(-\\d+)?${escape(ext)}$`,
    'i',
  ).test(stored)
}

// Adds missing example content without overwriting existing CMS records.
export async function seed(
  payload: Payload,
  {
    env = process.env,
  }: {
    env?: Record<string, string | undefined>
  } = {},
): Promise<SeedResult> {
  const result: SeedResult = {
    created: 0,
    skipped: 0,
  }

  async function findOne(
    collection: CollectionSlug,
    where: Where,
  ) {
    const found = await payload.find({
      collection,
      where,
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    return found.docs[0] as
      | { id: number | string }
      | undefined
  }

  async function keepOrCreate(
    existing: { id: number | string } | undefined,
    create: () => Promise<{ id: number }>,
  ) {
    if (existing) {
      result.skipped += 1
      return Number(existing.id)
    }

    const record = await create()

    result.created += 1

    return record.id
  }

  // 1. Find existing images.

  const existingImages = new Map<
    string,
    { id: number | string }
  >()

  for (const image of IMAGES) {
    const { name } = path.parse(image.filename)

    const candidates = await payload.find({
      collection: 'media',
      where: {
        filename: { contains: name },
      },
      limit: 100,
      depth: 0,
      overrideAccess: true,
    })

    const found = candidates.docs.find(
      (media) =>
        sameImage(media.filename, image.filename),
    )

    if (found) {
      existingImages.set(image.filename, found)
    }
  }

  const uploadsImages =
    existingImages.size < IMAGES.length

  if (
    uploadsImages &&
    env.VERCEL &&
    !env.BLOB_READ_WRITE_TOKEN
  ) {
    throw new PlainError(NO_BLOB_STORE_MESSAGE)
  }

  // 2. Add missing images.

  const imageIds = new Map<string, number>()

  for (const image of IMAGES) {
    const id = await keepOrCreate(
      existingImages.get(image.filename),
      () =>
        payload.create({
          collection: 'media',
          data: { alt: image.alt },
          filePath: path.join(
            IMAGES_FOLDER,
            image.filename,
          ),
          overrideAccess: true,
        }),
    )

    imageIds.set(image.filename, id)
  }

  // 3. Add activities.

  const topicIds = new Map<string, number>()

  for (const topic of CAMPUS_CYCLE.topics) {
    const id = await keepOrCreate(
      await findOne('topics', {
        slug: { equals: topic.slug },
      }),
      () =>
        payload.create({
          collection: 'topics',
          data: { ...topic },
          overrideAccess: true,
        }),
    )

    topicIds.set(topic.slug, id)
  }

  // 4. Add group classes and their relationships.

  for (const workshop of CAMPUS_CYCLE.workshops) {
    await keepOrCreate(
      await findOne('workshops', {
        slug: { equals: workshop.slug },
      }),
      () =>
        payload.create({
          collection: 'workshops',

          data: {
            title: workshop.title,
            slug: workshop.slug,
            level: workshop.level,
            day: workshop.day,
            startTime: workshop.startTime,
            endTime: workshop.endTime,
            price: workshop.price,
            groupSize: workshop.groupSize,

            summary: SUMMARIES[workshop.slug],

            description:
              workshopDescription(workshop),

            image: imageOf(imageIds, workshop),

            topics: workshop.topics.map(
              (slug) => idOf(topicIds, slug),
            ),
          },

          overrideAccess: true,
        }),
    )
  }

  // 5. Keep compatibility with the original collection.
  // PULSE Studio does not seed bicycle repair services.

  for (const repair of CAMPUS_CYCLE.repairs) {
    await keepOrCreate(
      await findOne('repairs', {
        name: { equals: repair.name },
      }),
      () =>
        payload.create({
          collection: 'repairs',
          data: { ...repair },
          overrideAccess: true,
        }),
    )
  }

  // 6. Add missing pages.

  for (const page of PAGES) {
    await keepOrCreate(
      await findOne('pages', {
        slug: { equals: page.slug },
      }),
      () =>
        payload.create({
          collection: 'pages',
          data: page,
          overrideAccess: true,
        }),
    )
  }

  // 7. Add shared site information.

  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
    overrideAccess: true,
  })

  if (facts.pricingRule) {
    result.skipped += 1
  } else {
    await payload.updateGlobal({
      slug: 'site-facts',

      data: {
        pricingRule: CAMPUS_CYCLE.pricingRule,
        place: CAMPUS_CYCLE.place,
        email: CAMPUS_CYCLE.email,
      },

      overrideAccess: true,
    })

    result.created += 1
  }

  return result
}
