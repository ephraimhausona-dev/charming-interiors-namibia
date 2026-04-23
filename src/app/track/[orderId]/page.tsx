import { Suspense } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { OrderTracker } from './OrderTracker'

export default async function OrderTrackingPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>
  searchParams: Promise<{ email?: string }>
}) {
  const { orderId } = await params
  const { email = '' } = await searchParams

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-2">Craft-Trace</p>
          <h1 className="font-serif text-3xl text-charcoal mb-8">Your order status.</h1>
          <Suspense fallback={<div className="h-40 bg-sand animate-pulse" />}>
            <OrderTracker orderId={orderId} clientEmail={email} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  )
}
