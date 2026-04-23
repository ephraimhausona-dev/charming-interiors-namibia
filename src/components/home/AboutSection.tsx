export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-6">Our Philosophy</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-8">
            Where craft meets
            <br />the digital age.
          </h2>
          <div className="space-y-5 text-charcoal-muted leading-relaxed">
            <p>
              At Charming Interiors Namibia, we believe great furniture begins long before wood meets chisel. It begins with vision — yours.
            </p>
            <p>
              Our phygital approach means you can design, customise, and walk through your pieces in augmented reality before they ever enter our workshop. Every decision is yours to make, informed by experience, not imagination alone.
            </p>
            <p>
              Then our craftspeople take over — working with locally sourced materials, time-honoured joinery techniques, and a commitment to furniture that lasts generations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { number: '200+', label: 'Bespoke pieces crafted' },
            { number: '8+', label: 'Years of craftsmanship' },
            { number: '100%', label: 'Namibian materials' },
            { number: '5★', label: 'Client satisfaction' },
          ].map(({ number, label }) => (
            <div key={label} className="bg-sand-light p-8 flex flex-col justify-center">
              <p className="font-serif text-4xl text-charcoal mb-2">{number}</p>
              <p className="text-sm text-charcoal-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
