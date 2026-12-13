
import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { SITE_TITLE } from '@/content/campus-cycle'
import './globals.css'

// Space Grotesk is hosted locally through next/font.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken-grotesk',
})

export const metadata: Metadata = {
  title: SITE_TITLE,
  description:
    'PULSE Studio is a welcoming space for movement, strength and balance. Discover yoga, pilates, strength training and mobility classes, and reserve your next session. A fictional website created for the course Building better websites.',
}

export default function SiteLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>

      <body className="flex min-h-screen flex-col">

        <Header />

        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-page flex-1 px-gutter focus:outline-none"
        >
          {children}
        </main>

        <Footer />

        {process.env.NEXT_PUBLIC_ANALYTICS === 'vercel' && (
          <Analytics />
        )}

      </body>

    </html>
  )
}
