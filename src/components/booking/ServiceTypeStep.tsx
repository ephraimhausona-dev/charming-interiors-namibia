'use client'

import { clsx } from 'clsx'
import { SERVICE_TYPES } from '@/lib/constants'
import type { ServiceType } from '@/types/booking'
import { Button } from '@/components/ui/Button'

interface ServiceTypeStepProps {
  selected: ServiceType | ''
  onSelect: (type: ServiceType) => void
  onNext: () => void
}

export function ServiceTypeStep({ selected, onSelect, onNext }: ServiceTypeStepProps) {
  return (
    <div>
      <h2 className="font-serif text-2xl text-charcoal mb-2">What can we help you with?</h2>
      <p className="text-charcoal-muted text-sm mb-6">Select the type of consultation you&apos;d like to book.</p>

      <div className="space-y-3 mb-8">
        {(Object.entries(SERVICE_TYPES) as [ServiceType, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={clsx(
              'w-full text-left px-5 py-4 border text-sm transition-colors',
              selected === key
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-sand bg-white text-charcoal hover:border-charcoal/50'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <Button onClick={onNext} disabled={!selected} className="w-full justify-center">
        Continue
      </Button>
    </div>
  )
}
