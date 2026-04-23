'use client'

import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { BookingFormState } from '@/hooks/useBookingForm'

interface ContactInfoStepProps {
  form: BookingFormState
  update: (fields: Partial<BookingFormState>) => void
  onNext: () => void
  onBack: () => void
}

export function ContactInfoStep({ form, update, onNext, onBack }: ContactInfoStepProps) {
  const valid = form.client_name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.client_email)

  return (
    <div>
      <h2 className="font-serif text-2xl text-charcoal mb-6">Your details.</h2>

      <div className="space-y-4 mb-8">
        <Input
          id="name"
          label="Full name"
          placeholder="Your name"
          value={form.client_name}
          onChange={(e) => update({ client_name: e.target.value })}
        />
        <Input
          id="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          value={form.client_email}
          onChange={(e) => update({ client_email: e.target.value })}
        />
        <Input
          id="phone"
          type="tel"
          label="Phone number (optional)"
          placeholder="+264 ..."
          value={form.client_phone}
          onChange={(e) => update({ client_phone: e.target.value })}
        />
        <div className="w-full">
          <label htmlFor="notes" className="block text-sm font-medium text-charcoal mb-1.5">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Briefly describe your project or any questions..."
            value={form.notes}
            onChange={(e) => update({ notes: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-sand text-charcoal placeholder-charcoal-muted font-sans text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-charcoal/30 focus:border-charcoal resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext} disabled={!valid} className="flex-1 justify-center">
          Review Booking
        </Button>
      </div>
    </div>
  )
}
