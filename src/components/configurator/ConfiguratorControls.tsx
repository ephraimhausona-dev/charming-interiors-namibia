'use client'

import { MaterialSwatch } from './MaterialSwatch'
import type { FurnitureProduct, MaterialOption } from '@/types/furniture'
import { Smartphone } from 'lucide-react'

interface ConfiguratorControlsProps {
  product: FurnitureProduct
  selectedMaterial: MaterialOption
  onMaterialChange: (material: MaterialOption) => void
}

export function ConfiguratorControls({
  product,
  selectedMaterial,
  onMaterialChange,
}: ConfiguratorControlsProps) {
  return (
    <div className="flex flex-col gap-6 p-6 bg-cream border-l border-sand min-w-[240px]">
      <div>
        <p className="text-xs uppercase tracking-widest text-charcoal-muted mb-1">Configuring</p>
        <p className="font-serif text-xl text-charcoal">{product.name}</p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-charcoal-muted mb-3">Upholstery</p>
        <div className="flex flex-wrap gap-2.5">
          {product.materials
            .filter((m) => m.category === 'upholstery')
            .map((m) => (
              <MaterialSwatch
                key={m.id}
                material={m}
                selected={selectedMaterial.id === m.id}
                onClick={() => onMaterialChange(m)}
              />
            ))}
        </div>
        <p className="text-xs text-charcoal-muted mt-2">{selectedMaterial.name}</p>
      </div>

      <div className="pt-4 border-t border-sand">
        <p className="text-xs uppercase tracking-widest text-charcoal-muted mb-2">Selected</p>
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 rounded-full border border-sand"
            style={{ backgroundColor: selectedMaterial.color }}
          />
          <span className="text-sm text-charcoal">{selectedMaterial.name}</span>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-sand flex flex-col gap-3">
        <a
          href={`/ar-view?model=${encodeURIComponent(product.modelFile)}`}
          className="flex items-center justify-center gap-2 border border-charcoal text-charcoal px-4 py-2 text-sm tracking-wide hover:bg-charcoal hover:text-cream transition-colors"
        >
          <Smartphone size={14} />
          View in AR
        </a>
        <a
          href="/book"
          className="flex items-center justify-center bg-charcoal text-cream px-4 py-2 text-sm tracking-wide hover:bg-charcoal/85 transition-colors"
        >
          Book Consultation
        </a>
      </div>
    </div>
  )
}
