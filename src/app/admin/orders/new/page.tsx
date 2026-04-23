'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function NewOrderPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    client_name: '', client_email: '', client_phone: '',
    furniture_name: '', material: '', finish: '',
    special_notes: '', estimated_delivery: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Failed to create order')
      setLoading(false)
    } else {
      router.push('/admin/orders')
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-3xl text-charcoal mb-8">New Order</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input id="client_name" label="Client name" value={form.client_name} onChange={(e) => update('client_name', e.target.value)} required />
          <Input id="client_email" type="email" label="Client email" value={form.client_email} onChange={(e) => update('client_email', e.target.value)} required />
        </div>
        <Input id="client_phone" label="Phone (optional)" value={form.client_phone} onChange={(e) => update('client_phone', e.target.value)} />
        <Input id="furniture_name" label="Furniture piece" placeholder="e.g. Oslo Sectional Sofa" value={form.furniture_name} onChange={(e) => update('furniture_name', e.target.value)} required />
        <div className="grid grid-cols-2 gap-4">
          <Input id="material" label="Material (optional)" value={form.material} onChange={(e) => update('material', e.target.value)} />
          <Input id="finish" label="Finish (optional)" value={form.finish} onChange={(e) => update('finish', e.target.value)} />
        </div>
        <Input id="estimated_delivery" type="date" label="Estimated delivery" value={form.estimated_delivery} onChange={(e) => update('estimated_delivery', e.target.value)} />
        <div className="w-full">
          <label className="block text-sm font-medium text-charcoal mb-1.5">Notes (optional)</label>
          <textarea rows={3} value={form.special_notes} onChange={(e) => update('special_notes', e.target.value)} className="w-full px-4 py-3 bg-white border border-sand text-charcoal text-sm focus:outline-none focus:border-charcoal resize-none" />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={loading} className="flex-1 justify-center">
            {loading ? 'Creating…' : 'Create Order'}
          </Button>
        </div>
      </form>
    </div>
  )
}
