'use client'

import { useOrderTracking } from '@/hooks/useOrderTracking'
import { OrderTimeline } from '@/components/tracking/OrderTimeline'
import { OrderDetails } from '@/components/tracking/OrderDetails'
import { Spinner } from '@/components/ui/Spinner'
import Link from 'next/link'

interface OrderTrackerProps {
  orderId: string
  clientEmail: string
}

export function OrderTracker({ orderId, clientEmail }: OrderTrackerProps) {
  const { order, loading, error } = useOrderTracking(orderId, clientEmail)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-8 h-8" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="text-center py-16">
        <p className="text-charcoal mb-2 font-medium">Order not found</p>
        <p className="text-charcoal-muted text-sm mb-6">{error}</p>
        <Link href="/track" className="text-sm border-b border-charcoal text-charcoal">
          Try again →
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <OrderDetails order={order} />
      <div>
        <p className="text-xs uppercase tracking-widest text-charcoal-muted mb-4">Production Progress</p>
        <OrderTimeline order={order} />
      </div>
      {order.estimated_delivery && (
        <p className="text-sm text-charcoal-muted">
          Updates appear in real time — no need to refresh this page.
        </p>
      )}
    </div>
  )
}
