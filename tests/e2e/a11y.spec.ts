
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { pagesToCheck, readChecksFile } from './checksFile'
import { readFixture } from './helpers'
import { EXAMPLE } from '../setup/example'

type PageToScan = {
  name: string
  path: string | (() => string)
  status?: number
}

// Public pages defined in the site's checks configuration.
const sitePages: PageToScan[] = pagesToCheck(
  readChecksFile(),
)
  .filter((page) => !page.path.includes('{'))
  .map((page) => ({
    name: page.path,
    path: page.path,
  }))

// Pages used when the example fixture is enabled.
const examplePages: PageToScan[] = [
  {
    name: 'home',
    path: '/',
  },

  ...(EXAMPLE.workshopPages
    ? [
        {
          name: 'group classes',
          path: '/workshops',
        },
        {
          name: 'group classes, filtered',
          path: '/workshops?topic=yoga&level=beginner',
        },
        {
          name: 'a group class',
          path: '/workshops/morning-yoga',
        },
        {
          name: 'an activity',
          path: '/topics/yoga',
        },
      ]
    : []),

  {
    name: 'reservations',
    path: '/clinics',
  },
  {
    name: 'the reservation schedule',
    path: () =>
      `/clinics/${readFixture().clinic.slug}`,
  },
  {
    name: 'the confirmation',
    path: () => readFixture().confirmation,
  },
  {
    name: 'about',
    path: '/about',
  },
  {
    name: 'privacy',
    path: '/privacy',
  },
  {
    name: 'contact',
    path: '/contact',
  },
  {
    name: 'page not found',
    path: '/no-such-page',
    status: 404,
  },
]

const pages = EXAMPLE.campusCycle
  ? examplePages
  : sitePages

for (const {
  name,
  path: where,
  status = 200,
} of pages) {
  test(
    `${name}: no serious or critical accessibility problems`,
    async ({ page }, testInfo) => {
      const path =
        typeof where === 'function' ? where() : where

      const response = await page.goto(path)

      expect(response?.status()).toBe(status)

      await expect(
        page.getByRole('heading', { level: 1 }),
      ).toBeVisible()

      const results = await new AxeBuilder({
        page,
      }).analyze()

      const blocking = results.violations.filter(
        (violation) =>
          violation.impact === 'serious' ||
          violation.impact === 'critical',
      )

      const minor = results.violations.filter(
        (violation) => !blocking.includes(violation),
      )

      if (minor.length) {
        testInfo.annotations.push({
          type: 'axe (not failing)',
          description: minor
            .map(
              (violation) =>
                `${violation.id} (${violation.impact})`,
            )
            .join(', '),
        })
      }

      const report = blocking.map(
        (violation) =>
          `${violation.impact}: ${violation.id}: ${violation.help}\n  ${violation.nodes
            .map((node) => node.target.join(' '))
            .join('\n  ')}`,
      )

      expect(
        report,
        `axe found serious or critical problems on ${path}`,
      ).toEqual([])
    },
  )
}

// Retain the original check for the documented Next.js
// limitation when JavaScript is disabled.
test(
  'page not found, without JavaScript: a 404, and today the empty page Next.js sends (known limit)',
  async ({ browser }) => {
    test.skip(
      !EXAMPLE.campusCycle,
      'The starter keeps this check on a known limit of Next.js.',
    )

    const context = await browser.newContext({
      javaScriptEnabled: false,
    })

    try {
      const page = await context.newPage()

      for (const path of [
        '/no-such-page',
        ...(EXAMPLE.workshopPages
          ? ['/workshops/no-such-workshop']
          : []),
        '/a/b/c',
      ]) {
        expect(
          (await page.goto(path))?.status(),
          path,
        ).toBe(404)

        expect(
          await page.locator('html').getAttribute('id'),
          path,
        ).toBe('__next_error__')

        expect(
          (await page.locator('body').innerText()).trim(),
          path,
        ).toBe('')
      }
    } finally {
      await context.close()
    }
  },
)
