'use client'

import { SERVICE_TYPES } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import type { BookingFormState } from '@/hooks/useBookingForm'
import type { ServiceType } from '@/types/booking'
import { format, parseISO } from 'date-fns'

interface BookingSummaryProps {
  form: BookingFormState
  onSubmit: () => void
  onBack: () => void
  submitting: boolean
  error: string | null
}

export function BookingSummary({ form, onSubmit, onBack, submitting, error }: BookingSummaryProps) {
  const rows = [
    { label: 'Service', value: SERVICE_TYPES[form.service_type as ServiceType] },
    { label: 'Date', value: form.booking_date ? format(parseISO(form.booking_date), 'EEEE, d MMMM yyyy') : '' },
    { label: 'Time', value: form.time_slot },
    { label: 'Name', value: form.client_name },
    { label: 'Email', value: form.client_email },
    ...(form.client_phone ? [{ label: 'Phone', value: form.client_phone }] : []),
    ...(form.notes ? [{ label: 'Notes', value: form.notes }] : []),
  ]

  return (
    <div>
      <h2 className="font-serif text-2xl text-charcoal mb-6">Review your booking.</h2>

      <div className="border border-sand mb-8">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex gap-4 px-5 py-3 border-b border-sand last:border-b-0">
            <p className="text-xs text-charcoal-muted w-16 shrink-0 pt-0.5">{label}</p>
            <p className="text-sm text-charcoal">{value}</p>
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack} disabled={submitting}>Back</Button>
        <Button onClick={onSubmit} disabled={submitting} className="flex-1 justify-center">
          {submitting ? 'Confirming…' : 'Confirm Booking'}
        </Button>
      </div>
    </div>
  )
}
