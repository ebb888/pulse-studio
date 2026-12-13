
import Link from 'next/link'
import { Activity } from 'lucide-react'
import { SITE_NAME } from '@/content/campus-cycle'

const MAIN_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/workshops', label: 'Group Classes' },
  { href: '/clinics', label: 'Reservations' },
]

const INFO_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="mt-section bg-[#19251f] text-[#ffffff] [&_a]:!text-white">

      <div className="mx-auto grid max-w-page gap-10 px-gutter py-14 sm:grid-cols-[2fr_1fr_1fr]">

        <div className="grid content-start gap-4">

          <Link
            href="/"
            className="flex w-fit items-center gap-3 !text-white"
          >

            <span className="flex size-10 items-center justify-center rounded-xl bg-[#ffffff] text-[#19251f]">
              <Activity
                size={26}
                aria-hidden="true"
              />
            </span>

            <span className="font-heading text-2xl font-black text-white">
              {SITE_NAME}
            </span>

          </Link>

          <p className="text-xl font-semibold text-white">
            Find your way to move.
          </p>

          <p className="max-w-[38ch] text-[#e2e8e3]">
            A welcoming space for movement, strength
            and balance. Discover group classes and
            make time for yourself at PULSE Studio.
          </p>

        </div>

        <nav
          aria-label="Footer main navigation"
          className="grid content-start gap-4"
        >

          <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-white">
            Explore
          </h2>

          <ul className="grid gap-3">

            {MAIN_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="!text-white underline-offset-4 hover:underline focus-visible:outline-white"
                >
                  {label}
                </Link>
              </li>
            ))}

          </ul>

        </nav>

        <nav
          aria-label="Footer information"
          className="grid content-start gap-4"
        >

          <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-white">
            Information
          </h2>

          <ul className="grid gap-3">

            {INFO_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="!text-white underline-offset-4 hover:underline focus-visible:outline-white"
                >
                  {label}
                </Link>
              </li>
            ))}

          </ul>

        </nav>

        <div className="grid gap-2 border-t border-[#64736a] pt-6 text-sm text-[#e2e8e3] sm:col-span-3">

          <p>
            © {new Date().getFullYear()} PULSE Studio.
          </p>

          <p>
            PULSE Studio is a fictional website created
            for the course Building better websites.
          </p>

        </div>

      </div>

    </footer>
  )
}
