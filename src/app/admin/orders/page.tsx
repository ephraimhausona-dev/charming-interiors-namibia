import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/Badge'
import { ORDER_STAGES } from '@/lib/constants'
import { format, parseISO } from 'date-fns'
import { OrderStageUpdater } from './OrderStageUpdater'
import Link from 'next/link'

export default async function AdminOrdersPage() {
  const supabase = await createClient()
  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-charcoal">Orders</h1>
        <Link
          href="/admin/orders/new"
          className="bg-charcoal text-cream px-5 py-2.5 text-sm hover:bg-charcoal/85 transition-colors"
        >
          + New Order
        </Link>
      </div>

      <div className="bg-white border border-sand overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-sand text-xs text-charcoal-muted uppercase tracking-wide">
              {['Reference', 'Client', 'Piece', 'Stage', 'Est. Delivery', 'Update Stage'].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(orders ?? []).map((o) => {
              const stageLabel = ORDER_STAGES.find((s) => s.key === o.current_stage)?.label ?? o.current_stage
              return (
                <tr key={o.id} className="border-b border-sand last:border-b-0 hover:bg-sand/20">
                  <td className="px-4 py-3 font-mono text-xs font-medium">{o.order_ref}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-charcoal">{o.client_name}</p>
                    <p className="text-xs text-charcoal-muted">{o.client_email}</p>
                  </td>
                  <td className="px-4 py-3">{o.furniture_name}</td>
                  <td className="px-4 py-3">
                    <Badge variant="info">{stageLabel}</Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-charcoal-muted">
                    {o.estimated_delivery ? format(parseISO(o.estimated_delivery), 'd MMM yyyy') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <OrderStageUpdater orderId={o.id} currentStage={o.current_stage} />
                  </td>
                </tr>
              )
            })}
            {!orders?.length && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-charcoal-muted">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
