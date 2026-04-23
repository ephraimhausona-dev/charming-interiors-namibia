'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { LayoutDashboard, CalendarCheck, Package, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/bookings', label: 'Bookings', icon: CalendarCheck, exact: false },
  { href: '/admin/orders', label: 'Orders', icon: Package, exact: false },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth')
    router.refresh()
  }

  return (
    <aside className="w-56 bg-charcoal text-cream flex flex-col py-8 px-4 shrink-0">
      <Link href="/" className="font-serif text-lg mb-10 px-2 text-cream/90 hover:text-cream">
        Charming Interiors
      </Link>

      <nav className="flex flex-col gap-1 flex-1">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-2.5 px-3 py-2.5 rounded text-sm transition-colors',
                active ? 'bg-cream/10 text-cream' : 'text-cream/60 hover:text-cream hover:bg-cream/5'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-cream/40 hover:text-cream transition-colors mt-4"
      >
        <LogOut size={16} />
        Sign out
      </button>
    </aside>
  )
}
