'use client'

import { useState } from 'react'
import type { ServiceType } from '@/types/booking'

export interface BookingFormState {
  service_type: ServiceType | ''
  booking_date: string
  time_slot: string
  client_name: string
  client_email: string
  client_phone: string
  notes: string
}

const initialState: BookingFormState = {
  service_type: '',
  booking_date: '',
  time_slot: '',
  client_name: '',
  client_email: '',
  client_phone: '',
  notes: '',
}

export function useBookingForm() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [form, setForm] = useState<BookingFormState>(initialState)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = (fields: Partial<BookingFormState>) =>
    setForm((prev) => ({ ...prev, ...fields }))

  const next = () => setStep((s) => Math.min(s + 1, 4) as 1 | 2 | 3 | 4)
  const back = () => setStep((s) => Math.max(s - 1, 1) as 1 | 2 | 3 | 4)

  const submit = async (): Promise<boolean> => {
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Booking failed')
      }
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
      return false
    } finally {
      setSubmitting(false)
    }
  }

  return { step, form, update, next, back, submit, submitting, error }
}
