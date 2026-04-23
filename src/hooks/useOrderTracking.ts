'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Order } from '@/types/order'

export function useOrderTracking(orderId: string, clientEmail: string) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function fetchOrder() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}?email=${encodeURIComponent(clientEmail)}`)
        if (!res.ok) throw new Error('Order not found. Check your order reference and email.')
        const data = await res.json()
        if (mounted) setOrder(data.order)
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : 'Failed to load order')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchOrder()

    // Real-time subscription after initial load
    const supabase = createClient()
    const channel = supabase
      .channel(`order-tracking-${orderId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders', filter: `order_ref=eq.${orderId}` },
        (payload) => {
          if (mounted) setOrder(payload.new as Order)
        }
      )
      .subscribe()

    return () => {
      mounted = false
      supabase.removeChannel(channel)
    }
  }, [orderId, clientEmail])

  return { order, loading, error }
}
