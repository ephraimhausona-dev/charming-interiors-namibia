'use client'

import { clsx } from 'clsx'
import type { MaterialOption } from '@/types/furniture'

interface MaterialSwatchProps {
  material: MaterialOption
  selected: boolean
  onClick: () => void
}

export function MaterialSwatch({ material, selected, onClick }: MaterialSwatchProps) {
  return (
    <button
      onClick={onClick}
      title={material.name}
      className={clsx(
        'w-9 h-9 rounded-full border-2 transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2',
        selected ? 'border-charcoal scale-110' : 'border-transparent'
      )}
      style={{ backgroundColor: material.color }}
      aria-label={material.name}
      aria-pressed={selected}
    />
  )
}
