import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CheckCircle } from 'lucide-react'

export default function BookingConfirmationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-6 min-h-screen flex items-center justify-center">
        <div className="max-w-md text-center">
          <CheckCircle className="w-14 h-14 text-charcoal mx-auto mb-6 opacity-60" />
          <h1 className="font-serif text-3xl text-charcoal mb-4">Booking received.</h1>
          <p className="text-charcoal-muted mb-8 leading-relaxed">
            Thank you. We have received your consultation request and will confirm your appointment by email within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="border border-charcoal text-charcoal px-8 py-3 text-sm hover:bg-charcoal hover:text-cream transition-colors">
              Back to Home
            </Link>
            <Link href="/track" className="bg-charcoal text-cream px-8 py-3 text-sm hover:bg-charcoal/85 transition-colors">
              Track an Order
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
