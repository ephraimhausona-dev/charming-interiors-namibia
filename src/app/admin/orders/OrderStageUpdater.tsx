'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ORDER_STAGES } from '@/lib/constants'
import type { OrderStage } from '@/types/order'

interface OrderStageUpdaterProps {
  orderId: string
  currentStage: OrderStage
}

export function OrderStageUpdater({ orderId, currentStage }: OrderStageUpdaterProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stage = e.target.value as OrderStage
    setLoading(true)
    await fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_stage: stage }),
    })
    router.refresh()
    setLoading(false)
  }

  return (
    <select
      defaultValue={currentStage}
      onChange={handleChange}
      disabled={loading || currentStage === 'completed'}
      className="text-xs border border-sand bg-white text-charcoal px-2 py-1.5 focus:outline-none focus:border-charcoal disabled:opacity-50"
    >
      {ORDER_STAGES.map((s) => (
        <option key={s.key} value={s.key}>{s.label}</option>
      ))}
    </select>
  )
}
