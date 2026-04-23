import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-2xl text-cream mb-3">Charming Interiors</p>
          <p className="text-sm leading-relaxed text-cream/60">
            Phygital furniture and interior design studio in Namibia. Where craftsmanship meets digital experience.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-cream/40 mb-4">Services</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/book" className="hover:text-cream transition-colors">Book a Consultation</Link></li>
            <li><Link href="/configurator" className="hover:text-cream transition-colors">3D Configurator</Link></li>
            <li><Link href="/ar-view" className="hover:text-cream transition-colors">View in AR</Link></li>
            <li><Link href="/track" className="hover:text-cream transition-colors">Track My Order</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-cream/40 mb-4">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>Windhoek, Namibia</li>
            <li>
              <a href="mailto:hello@charminginteriors.na" className="hover:text-cream transition-colors">
                hello@charminginteriors.na
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/30">
        <p>© {new Date().getFullYear()} Charming Interiors Namibia. All rights reserved.</p>
        <p>Crafted with purpose.</p>
      </div>
    </footer>
  )
}
