import type { ServiceType } from '@/types/booking'
import type { OrderStage } from '@/types/order'
import type { FurnitureProduct } from '@/types/furniture'

export const SERVICE_TYPES: Record<ServiceType, string> = {
  interior_design_consultation: 'Interior Design Consultation',
  furniture_selection: 'Furniture Selection',
  space_planning: 'Space Planning',
  '3d_visualization_review': '3D Visualisation Review',
  ar_walkthrough_session: 'AR Walkthrough Session',
}

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00',
]

export const ORDER_STAGES: { key: OrderStage; label: string; icon: string }[] = [
  { key: 'design_review', label: 'Design Review', icon: 'ruler' },
  { key: 'material_sourcing', label: 'Material Sourcing', icon: 'box' },
  { key: 'crafting', label: 'Crafting', icon: 'hammer' },
  { key: 'quality_check', label: 'Quality Check', icon: 'magnifier' },
  { key: 'delivery', label: 'Delivery', icon: 'truck' },
  { key: 'completed', label: 'Completed', icon: 'check' },
]

export const FURNITURE_PRODUCTS: FurnitureProduct[] = [
  {
    id: 'sheen-chair',
    name: 'Bergen Lounge Chair',
    modelFile: '/models/SheenChair.glb',
    category: 'chair',
    materials: [
      { id: 'charcoal-linen', name: 'Charcoal Linen', category: 'upholstery', color: '#3D3D3D' },
      { id: 'cream-boucle', name: 'Cream Boucle', category: 'upholstery', color: '#F5F0E8' },
      { id: 'terracotta-velvet', name: 'Terracotta Velvet', category: 'upholstery', color: '#C07A5B' },
      { id: 'sage-linen', name: 'Sage Linen', category: 'upholstery', color: '#8A9E89' },
    ],
  },
]
