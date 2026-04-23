import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/Badge'
import type { BookingStatus } from '@/types/booking'
import { SERVICE_TYPES } from '@/lib/constants'
import { format, parseISO } from 'date-fns'
import { BookingActionsClient } from './BookingActionsClient'

const STATUS_VARIANT: Record<BookingStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'warning',
  confirmed: 'success',
  cancelled: 'danger',
  completed: 'info',
}

export default async function AdminBookingsPage() {
  const supabase = await createClient()
  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .order('booking_date', { ascending: true })

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal mb-8">Bookings</h1>

      <div className="bg-white border border-sand overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sand text-xs text-charcoal-muted uppercase tracking-wide">
              {['Date', 'Time', 'Client', 'Service', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(bookings ?? []).map((b) => (
              <tr key={b.id} className="border-b border-sand last:border-b-0 hover:bg-sand/20">
                <td className="px-4 py-3">{format(parseISO(b.booking_date), 'd MMM yyyy')}</td>
                <td className="px-4 py-3">{b.time_slot}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-charcoal">{b.client_name}</p>
                  <p className="text-xs text-charcoal-muted">{b.client_email}</p>
                </td>
                <td className="px-4 py-3 text-xs">{SERVICE_TYPES[b.service_type as keyof typeof SERVICE_TYPES] ?? b.service_type}</td>
                <td className="px-4 py-3">
                  <Badge variant={STATUS_VARIANT[b.status as BookingStatus]}>{b.status}</Badge>
                </td>
                <td className="px-4 py-3">
                  <BookingActionsClient bookingId={b.id} currentStatus={b.status as BookingStatus} />
                </td>
              </tr>
            ))}
            {!bookings?.length && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-charcoal-muted">No bookings yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
