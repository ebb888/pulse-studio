
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/workshops', label: 'Group Classes' },
  { href: '/clinics', label: 'Reservations' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const ACCOUNT_LINK = {
  href: '/account',
  label: 'My bookings',
}

const LOGIN_LINK = {
  href: '/account/login',
  label: 'Log in',
}

function currentFor(
  href: string,
  pathname: string,
): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  if (href === '/') return undefined
  if (pathname.startsWith(`${href}/`)) return 'true'
  if (href === '/workshops' && pathname.startsWith('/topics/')) return 'true'
  return undefined
}

export function MainNav({
  account = false,
  loggedIn = false,
}: {
  account?: boolean
  loggedIn?: boolean
}) {
  const pathname = usePathname() ?? ''

  const links = account
    ? [...LINKS, loggedIn ? ACCOUNT_LINK : LOGIN_LINK]
    : LINKS

  return (
    <nav aria-label="Main navigation">
      <ul className="flex flex-wrap gap-x-2 gap-y-2">

        {links.map(({ href, label }) => {
          const current = currentFor(href, pathname)

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current}
                className={cn(
                  'flex min-h-11 items-center rounded-full px-4 font-medium no-underline transition-colors focus-visible:outline-offset-4',
                  current
                    ? 'bg-ink text-canvas font-semibold'
                    : 'text-ink hover:bg-mint-wash',
                )}
              >
                {label}
              </Link>
            </li>
          )
        })}

      </ul>
    </nav>
  )
}
