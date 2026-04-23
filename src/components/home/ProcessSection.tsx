const steps = [
  {
    number: '01',
    title: 'Design Review',
    description: 'We refine your vision — dimensions, materials, and aesthetic — in a collaborative session.',
  },
  {
    number: '02',
    title: 'Material Sourcing',
    description: 'Premium Namibian hardwoods, imported fabrics, and artisan finishes are selected and prepared.',
  },
  {
    number: '03',
    title: 'Crafting',
    description: 'Our master craftspeople build your piece by hand in our Windhoek workshop.',
  },
  {
    number: '04',
    title: 'Quality Check',
    description: 'Every joint, finish, and dimension is verified before your piece leaves our hands.',
  },
  {
    number: '05',
    title: 'Delivery',
    description: 'White-glove delivery and placement in your space, exactly where it belongs.',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-24 px-6 bg-sand-light">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-4">The Craft-Trace Process</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
            Follow your piece,<br />every step of the way.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative p-6 border-t border-charcoal/10 md:border-t-0 md:border-l first:border-l-0"
            >
              <p className="font-serif text-5xl text-charcoal/10 mb-4">{step.number}</p>
              <p className="font-medium text-charcoal mb-2 text-sm">{step.title}</p>
              <p className="text-charcoal-muted text-xs leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/track"
            className="inline-flex items-center gap-2 text-sm text-charcoal border-b border-charcoal pb-0.5 hover:gap-3 transition-all"
          >
            Track an existing order →
          </a>
        </div>
      </div>
    </section>
  )
}
