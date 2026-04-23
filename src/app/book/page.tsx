import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BookingForm } from '@/components/booking/BookingForm'

export default function BookPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-2">Virtual Consultation</p>
          <h1 className="font-serif text-4xl text-charcoal">Book a consultation.</h1>
        </div>
        <BookingForm />
      </main>
      <Footer />
    </>
  )
}
