
import Image from 'next/image'
import type { ReactNode } from 'react'

const TAGLINE = 'Movement · Strength · Balance'

type HeroProps = {
  title: string
  text?: string | null
  actions?: ReactNode
  image?: {
    src: string
    alt: string
    width: number
    height: number
  } | null
}

export function Hero({
  title,
  text,
  actions,
  image,
}: HeroProps) {
  return (
    <section className="grid items-center gap-block rounded-panel bg-mint-wash p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:p-14">

      <div className="grid gap-6">

        <div className="flex items-center gap-3">

          <span
            aria-hidden="true"
            className="h-px w-8 bg-ink"
          />

          <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">
            {TAGLINE}
          </p>

        </div>

        <h1 className="text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {text && (
          <p className="max-w-[46ch] text-lg leading-relaxed">
            {text}
          </p>
        )}

        {actions && (
          <div className="mt-2 flex flex-wrap gap-3">
            {actions}
          </div>
        )}

        <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm font-medium text-ink-soft">

          <span>Yoga</span>
          <span>Pilates</span>
          <span>Strength</span>
          <span>Mobility</span>

        </div>

      </div>

      {image && (
        <div className="relative aspect-[4/5] overflow-hidden rounded-panel sm:aspect-[4/3] lg:aspect-[4/5]">

          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-16">

            <p className="text-sm font-medium uppercase tracking-[0.12em] text-white">
              Your space to move.
            </p>

          </div>

        </div>
      )}

    </section>
  )
}
