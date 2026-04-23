'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches && videoRef.current) {
      videoRef.current.pause()
    }
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/video/moving-furniture.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/poster.jpg"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <p className="text-cream/70 text-sm uppercase tracking-[0.25em] mb-6 font-sans">
            Phygital Furniture &amp; Design
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-cream leading-[1.05] mb-8">
            Crafted for
            <br />
            <em className="not-italic text-accent-warm">your space.</em>
          </h1>
          <p className="text-cream/80 text-lg md:text-xl leading-relaxed mb-10 font-sans font-light max-w-lg">
            Design, visualise, and commission bespoke furniture — experienced in 3D and AR before a single nail is driven.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/configurator"
              className="inline-flex items-center gap-2 bg-cream text-charcoal px-8 py-4 text-sm font-medium tracking-wide hover:bg-sand transition-colors"
            >
              Start Designing
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 border border-cream text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-cream/10 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/50">
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-cream/30" />
      </div>
    </section>
  )
}
