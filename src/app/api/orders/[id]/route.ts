import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { OrderStage } from '@/types/order'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { searchParams } = new URL(request.url)
  const email = searchParams.get('email')

  const supabase = await createClient()

  // Public lookup: requires both order_ref and email for security
  const { data: { user } } = await supabase.auth.getUser()
  const isAdmin = !!user

  let query = supabase.from('orders').select('*')

  if (isAdmin) {
    query = query.eq('id', id)
  } else {
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 })
    query = query.eq('order_ref', id).eq('client_email', email)
  }

  const { data, error } = await query.single()
  if (error || !data) return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  return NextResponse.json({ order: data })
}

const STAGE_TIMESTAMP_MAP: Record<OrderStage, string> = {
  design_review: 'design_review_at',
  material_sourcing: 'material_sourcing_at',
  crafting: 'crafting_at',
  quality_check: 'quality_check_at',
  delivery: 'delivery_at',
  completed: 'completed_at',
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { current_stage, stage_note, estimated_delivery } = body

  const update: Record<string, unknown> = {}

  if (current_stage) {
    update.current_stage = current_stage
    const tsField = STAGE_TIMESTAMP_MAP[current_stage as OrderStage]
    if (tsField) update[tsField] = new Date().toISOString()
  }

  if (stage_note && current_stage) {
    // Merge note into stage_notes JSONB
    const { data: existing } = await supabase
      .from('orders')
      .select('stage_notes')
      .eq('id', id)
      .single()
    update.stage_notes = { ...(existing?.stage_notes ?? {}), [current_stage]: stage_note }
  }

  if (estimated_delivery) update.estimated_delivery = estimated_delivery

  const { data, error } = await supabase
    .from('orders')
    .update(update)
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  return NextResponse.json({ order: data })
}
