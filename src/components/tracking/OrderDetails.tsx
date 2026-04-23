import type { Order } from '@/types/order'
import { format, parseISO } from 'date-fns'
import { Badge } from '@/components/ui/Badge'
import { ORDER_STAGES } from '@/lib/constants'

interface OrderDetailsProps {
  order: Order
}

export function OrderDetails({ order }: OrderDetailsProps) {
  const stageLabel = ORDER_STAGES.find((s) => s.key === order.current_stage)?.label ?? order.current_stage

  return (
    <div className="bg-white border border-sand p-6 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-charcoal-muted uppercase tracking-widest mb-1">Order Reference</p>
          <p className="font-mono text-lg font-medium text-charcoal">{order.order_ref}</p>
        </div>
        <Badge variant="info">{stageLabel}</Badge>
      </div>

      <div className="border-t border-sand pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: 'Piece', value: order.furniture_name },
          { label: 'Material', value: order.material ?? '—' },
          { label: 'Finish', value: order.finish ?? '—' },
          {
            label: 'Est. Delivery',
            value: order.estimated_delivery
              ? format(parseISO(order.estimated_delivery), 'd MMMM yyyy')
              : 'To be confirmed',
          },
          { label: 'Order Date', value: format(parseISO(order.created_at), 'd MMMM yyyy') },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-charcoal-muted mb-0.5">{label}</p>
            <p className="text-sm text-charcoal">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
