'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { BookingStatus } from '@/types/booking'

interface BookingActionsClientProps {
  bookingId: string
  currentStatus: BookingStatus
}

export function BookingActionsClient({ bookingId, currentStatus }: BookingActionsClientProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const update = async (status: BookingStatus) => {
    setLoading(true)
    await fetch(`/api/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    router.refresh()
    setLoading(false)
  }

  if (currentStatus === 'cancelled' || currentStatus === 'completed') return null

  return (
    <div className="flex gap-2">
      {currentStatus === 'pending' && (
        <button
          onClick={() => update('confirmed')}
          disabled={loading}
          className="text-xs bg-charcoal text-cream px-3 py-1 hover:bg-charcoal/85 disabled:opacity-50"
        >
          Confirm
        </button>
      )}
      <button
        onClick={() => update('cancelled')}
        disabled={loading}
        className="text-xs border border-red-300 text-red-600 px-3 py-1 hover:bg-red-50 disabled:opacity-50"
      >
        Cancel
      </button>
    </div>
  )
}
