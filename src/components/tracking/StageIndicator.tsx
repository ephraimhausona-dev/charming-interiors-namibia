import { clsx } from 'clsx'
import { Ruler, Package, Hammer, Microscope, Truck, CheckCircle } from 'lucide-react'
import type { OrderStage } from '@/types/order'

const ICONS: Record<OrderStage, React.ReactNode> = {
  design_review: <Ruler size={14} />,
  material_sourcing: <Package size={14} />,
  crafting: <Hammer size={14} />,
  quality_check: <Microscope size={14} />,
  delivery: <Truck size={14} />,
  completed: <CheckCircle size={14} />,
}

type Status = 'completed' | 'current' | 'upcoming'

interface StageIndicatorProps {
  stage: OrderStage
  label: string
  status: Status
  timestamp?: string | null
  note?: string
}

export function StageIndicator({ stage, label, status, timestamp, note }: StageIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-2 min-w-[90px]">
      <div
        className={clsx(
          'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors',
          {
            'bg-charcoal border-charcoal text-cream': status === 'completed',
            'bg-cream border-charcoal text-charcoal animate-[stage-pulse_2s_ease-in-out_infinite]': status === 'current',
            'bg-sand border-sand text-charcoal-muted': status === 'upcoming',
          }
        )}
      >
        {ICONS[stage]}
      </div>
      <div className="text-center">
        <p className={clsx('text-xs font-medium', status === 'upcoming' ? 'text-charcoal-muted' : 'text-charcoal')}>
          {label}
        </p>
        {timestamp && (
          <p className="text-[10px] text-charcoal-muted mt-0.5">
            {new Date(timestamp).toLocaleDateString('en-NA', { day: 'numeric', month: 'short' })}
          </p>
        )}
        {note && status === 'current' && (
          <p className="text-[10px] text-charcoal-muted mt-0.5 max-w-[80px]">{note}</p>
        )}
      </div>
    </div>
  )
}
