import Link from 'next/link'

export function BookingTeaser() {
  return (
    <section id="book" className="py-24 px-6 bg-charcoal text-cream">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-cream/40 mb-6">Virtual Consultation</p>
        <h2 className="font-serif text-4xl md:text-6xl mb-6">
          Begin your project
          <br />with a conversation.
        </h2>
        <p className="text-cream/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Book a virtual consultation with our design team. We will walk through your space, understand your vision, and build a brief that our craftspeople can bring to life.
        </p>
        <Link
          href="/book"
          className="inline-flex items-center bg-cream text-charcoal px-10 py-4 text-sm font-medium tracking-wide hover:bg-sand transition-colors"
        >
          Schedule a Consultation
        </Link>
      </div>
    </section>
  )
}
