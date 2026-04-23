import { Suspense } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ARViewerClient } from './ARViewerClient'

export default function ARViewPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-2">Web AR</p>
          <h1 className="font-serif text-3xl text-charcoal mb-2">See it in your space.</h1>
          <p className="text-charcoal-muted text-sm mb-8">
            Tap the AR button below to place furniture in your room using your phone&apos;s camera.
          </p>
          <Suspense fallback={<div className="h-[400px] bg-sand-light animate-pulse" />}>
            <ARViewerClient />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  )
}
