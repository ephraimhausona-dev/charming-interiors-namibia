import Link from 'next/link'

export function ConfiguratorTeaser() {
  return (
    <section id="configurator" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="bg-sand aspect-[4/3] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sand via-sand-light to-cream" />
            <div className="relative text-center">
              <div className="w-24 h-24 border border-charcoal/20 mx-auto mb-4 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="text-charcoal/40">
                  <path d="M6 26V14l10-8 10 8v12H6z" />
                  <rect x="11" y="18" width="10" height="8" />
                </svg>
              </div>
              <p className="text-xs text-charcoal-muted tracking-wide">3D Preview</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-6">3D Configurator</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6">
            Design it exactly
            <br />as you imagine it.
          </h2>
          <p className="text-charcoal-muted leading-relaxed mb-8">
            Choose your piece, select your materials — upholstery, frame wood, leg finish — and watch it transform in real time. Then send it directly to your phone for an AR preview in your own room.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/configurator"
              className="inline-flex items-center bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-charcoal/85 transition-colors"
            >
              Open Configurator
            </Link>
            <Link
              href="/ar-view"
              className="inline-flex items-center border border-charcoal text-charcoal px-8 py-4 text-sm font-medium tracking-wide hover:bg-charcoal hover:text-cream transition-colors"
            >
              View in AR
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
