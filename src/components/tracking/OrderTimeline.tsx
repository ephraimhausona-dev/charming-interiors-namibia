import { StageIndicator } from './StageIndicator'
import { ORDER_STAGES } from '@/lib/constants'
import type { Order, OrderStage } from '@/types/order'
import { clsx } from 'clsx'

const STAGE_KEYS = ORDER_STAGES.map((s) => s.key)

const TIMESTAMP_MAP: Partial<Record<OrderStage, string>> = {
  design_review: 'design_review_at',
  material_sourcing: 'material_sourcing_at',
  crafting: 'crafting_at',
  quality_check: 'quality_check_at',
  delivery: 'delivery_at',
  completed: 'completed_at',
}

interface OrderTimelineProps {
  order: Order
}

export function OrderTimeline({ order }: OrderTimelineProps) {
  const currentIndex = STAGE_KEYS.indexOf(order.current_stage)

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex items-start gap-0 min-w-[600px]">
        {ORDER_STAGES.map((stage, i) => {
          const status =
            i < currentIndex ? 'completed' :
            i === currentIndex ? 'current' : 'upcoming'

          const tsKey = TIMESTAMP_MAP[stage.key] as keyof Order | undefined
          const timestamp = tsKey ? (order[tsKey] as string | null) : null
          const note = order.stage_notes?.[stage.key]

          return (
            <div key={stage.key} className="flex items-center flex-1 last:flex-none">
              <StageIndicator
                stage={stage.key}
                label={stage.label}
                status={status}
                timestamp={timestamp}
                note={note}
              />
              {i < ORDER_STAGES.length - 1 && (
                <div
                  className={clsx(
                    'flex-1 h-0.5 mb-6 transition-colors',
                    i < currentIndex ? 'bg-charcoal' : 'bg-sand'
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
