import { createClient } from '@/lib/supabase/server'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [
    { count: totalBookings },
    { count: pendingBookings },
    { count: totalOrders },
    { count: activeOrders },
  ] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }).neq('current_stage', 'completed'),
  ])

  const stats = [
    { label: 'Total Bookings', value: totalBookings ?? 0 },
    { label: 'Pending Confirmation', value: pendingBookings ?? 0 },
    { label: 'Total Orders', value: totalOrders ?? 0 },
    { label: 'Active Orders', value: activeOrders ?? 0 },
  ]

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value }) => (
          <div key={label} className="bg-white border border-sand p-6">
            <p className="text-3xl font-serif text-charcoal mb-1">{value}</p>
            <p className="text-xs text-charcoal-muted uppercase tracking-wide">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a href="/admin/bookings" className="bg-white border border-sand p-6 hover:border-charcoal/30 transition-colors block">
          <p className="font-medium text-charcoal mb-1">Manage Bookings</p>
          <p className="text-sm text-charcoal-muted">Confirm, cancel, or view consultation bookings.</p>
        </a>
        <a href="/admin/orders" className="bg-white border border-sand p-6 hover:border-charcoal/30 transition-colors block">
          <p className="font-medium text-charcoal mb-1">Manage Orders</p>
          <p className="text-sm text-charcoal-muted">Update order stages and add production notes.</p>
        </a>
      </div>
    </div>
  )
}
