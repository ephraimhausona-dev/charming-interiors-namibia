import Link from 'next/link'

const products = [
  { name: 'Bergen Lounge Chair', category: 'Seating', material: 'Boucle · Ash Wood' },
  { name: 'Oslo Sectional Sofa', category: 'Seating', material: 'Linen · Walnut' },
  { name: 'Fjord Coffee Table', category: 'Tables', material: 'White Oak · Black Steel' },
  { name: 'Lund Bookshelf', category: 'Storage', material: 'Natural Pine' },
]

export function FeaturedProducts() {
  return (
    <section className="py-24 px-6 bg-sand-light">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-4">Collection</p>
            <h2 className="font-serif text-4xl text-charcoal">Signature pieces.</h2>
          </div>
          <Link href="/configurator" className="hidden md:block text-sm text-charcoal border-b border-charcoal pb-0.5 hover:opacity-60 transition-opacity">
            Configure any piece →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Link
              key={p.name}
              href="/configurator"
              className="group block bg-sand aspect-[3/4] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sand to-sand-light flex items-center justify-center">
                <div className="w-16 h-16 border border-charcoal/15 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-charcoal/30">
                    <rect x="3" y="10" width="18" height="10" rx="1" />
                    <path d="M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
                    <path d="M7 20v2M17 20v2" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-charcoal/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-cream text-xs tracking-wide mb-1">{p.category}</p>
                <p className="text-cream font-medium text-sm">{p.name}</p>
                <p className="text-cream/60 text-xs">{p.material}</p>
              </div>
              <div className="absolute top-4 right-4 bg-cream/90 px-3 py-1 text-xs text-charcoal opacity-0 group-hover:opacity-100 transition-opacity">
                Configure
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
