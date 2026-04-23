'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export function OrderSearchForm() {
  const router = useRouter()
  const [ref, setRef] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ref.trim() || !email.trim()) {
      setError('Please enter both your order reference and email.')
      return
    }
    setError('')
    router.push(`/track/${encodeURIComponent(ref.trim().toUpperCase())}?email=${encodeURIComponent(email.trim())}`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <Input
        id="order_ref"
        label="Order reference"
        placeholder="CIN-ALPHA01"
        value={ref}
        onChange={(e) => setRef(e.target.value.toUpperCase())}
        className="uppercase"
      />
      <Input
        id="email"
        type="email"
        label="Email address used when ordering"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" className="w-full justify-center">Track My Order</Button>
    </form>
  )
}
