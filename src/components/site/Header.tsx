
import { headers } from 'next/headers'
import Link from 'next/link'
import { Activity } from 'lucide-react'
import { getPayload } from 'payload'
import { signOut } from '@/app/(site)/account/actions'
import { Button } from '@/components/ui/button'
import { SITE_NAME } from '@/content/campus-cycle'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'
import { MainNav } from './MainNav'

async function loggedInMember() {
  if (!membersAreaOn()) return null

  try {
    return await signedInMember(await getPayload({ config }), await headers())
  } catch (error) {
    console.error('Could not look up the logged-in member:', error)
    return null
  }
}

export async function Header() {
  const member = await loggedInMember()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-10 rounded-control bg-ink font-bold text-canvas no-underline focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>

      <header className="border-b border-line bg-canvas">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-gutter py-5">

          <Link
            href="/"
            className="flex min-h-11 items-center gap-3 font-heading text-2xl font-black tracking-tight text-ink no-underline"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-control bg-ink text-canvas">
              <Activity
                aria-hidden="true"
                className="size-7"
                strokeWidth={2.25}
              />
            </span>

            {SITE_NAME}
          </Link>

          <MainNav
            account={membersAreaOn()}
            loggedIn={member !== null}
          />

          {member && (
            <form
              action={signOut}
              className="flex min-h-11 flex-wrap items-center gap-3"
            >
              <span className="font-semibold">
                {member.name || member.email}
              </span>

              <Button type="submit" variant="secondary">
                Log out
              </Button>
            </form>
          )}

        </div>
      </header>
    </>
  )
}
