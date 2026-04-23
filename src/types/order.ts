export type OrderStage =
  | 'design_review'
  | 'material_sourcing'
  | 'crafting'
  | 'quality_check'
  | 'delivery'
  | 'completed'

export interface Order {
  id: string
  created_at: string
  updated_at: string
  order_ref: string
  client_name: string
  client_email: string
  client_phone: string | null
  furniture_name: string
  material: string | null
  finish: string | null
  dimensions: { width?: number; depth?: number; height?: number } | null
  special_notes: string | null
  current_stage: OrderStage
  design_review_at: string | null
  material_sourcing_at: string | null
  crafting_at: string | null
  quality_check_at: string | null
  delivery_at: string | null
  completed_at: string | null
  stage_notes: Record<string, string>
  estimated_delivery: string | null
  assigned_admin: string | null
}

export interface CreateOrderPayload {
  client_name: string
  client_email: string
  client_phone?: string
  furniture_name: string
  material?: string
  finish?: string
  dimensions?: { width?: number; depth?: number; height?: number }
  special_notes?: string
  estimated_delivery?: string
}
