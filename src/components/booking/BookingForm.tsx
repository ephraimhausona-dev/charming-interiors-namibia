'use client'

import { useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { useBookingForm } from '@/hooks/useBookingForm'
import { ServiceTypeStep } from './ServiceTypeStep'
import { DateTimeStep } from './DateTimeStep'
import { ContactInfoStep } from './ContactInfoStep'
import { BookingSummary } from './BookingSummary'
import type { ServiceType } from '@/types/booking'

const STEPS = ['Service', 'Date & Time', 'Your Details', 'Review']

export function BookingForm() {
  const router = useRouter()
  const { step, form, update, next, back, submit, submitting, error } = useBookingForm()

  const handleSubmit = async () => {
    const ok = await submit()
    if (ok) router.push('/book/confirmation')
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Step progress */}
      <div className="flex items-center mb-10">
        {STEPS.map((label, i) => {
          const s = i + 1
          return (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={clsx(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
                    s < step ? 'bg-charcoal text-cream' :
                    s === step ? 'bg-charcoal text-cream' :
                    'bg-sand text-charcoal-muted'
                  )}
                >
                  {s < step ? '✓' : s}
                </div>
                <span className={clsx('text-xs hidden sm:block', s === step ? 'text-charcoal' : 'text-charcoal-muted')}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={clsx('flex-1 h-px mx-2 transition-colors', s < step ? 'bg-charcoal' : 'bg-sand')} />
              )}
            </div>
          )
        })}
      </div>

      {/* Step content */}
      {step === 1 && (
        <ServiceTypeStep
          selected={form.service_type}
          onSelect={(t) => update({ service_type: t as ServiceType })}
          onNext={next}
        />
      )}
      {step === 2 && (
        <DateTimeStep
          selectedDate={form.booking_date}
          selectedSlot={form.time_slot}
          onDateChange={(d) => update({ booking_date: d })}
          onSlotChange={(s) => update({ time_slot: s })}
          onNext={next}
          onBack={back}
        />
      )}
      {step === 3 && (
        <ContactInfoStep form={form} update={update} onNext={next} onBack={back} />
      )}
      {step === 4 && (
        <BookingSummary
          form={form}
          onSubmit={handleSubmit}
          onBack={back}
          submitting={submitting}
          error={error}
        />
      )}
    </div>
  )
}
