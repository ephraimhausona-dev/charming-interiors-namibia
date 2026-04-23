import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { OrderSearchForm } from '@/components/tracking/OrderSearchForm'

export default function TrackPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-2">Craft-Trace</p>
          <h1 className="font-serif text-4xl text-charcoal mb-3">Track your order.</h1>
          <p className="text-charcoal-muted mb-10 max-w-lg">
            Enter the order reference and email address from your confirmation email to follow your piece through every stage of production.
          </p>
          <OrderSearchForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
