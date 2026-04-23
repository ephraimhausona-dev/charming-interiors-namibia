import { clsx } from 'clsx'

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'w-6 h-6 border-2 border-sand border-t-charcoal rounded-full animate-spin',
        className
      )}
      role="status"
      aria-label="Loading"
    />
  )
}
