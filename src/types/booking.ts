export type ServiceType =
  | 'interior_design_consultation'
  | 'furniture_selection'
  | 'space_planning'
  | '3d_visualization_review'
  | 'ar_walkthrough_session'

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface Booking {
  id: string
  created_at: string
  updated_at: string
  client_name: string
  client_email: string
  client_phone: string | null
  service_type: ServiceType
  booking_date: string
  time_slot: string
  notes: string | null
  status: BookingStatus
  confirmed_by: string | null
  confirmation_sent_at: string | null
}

export interface CreateBookingPayload {
  client_name: string
  client_email: string
  client_phone?: string
  service_type: ServiceType
  booking_date: string
  time_slot: string
  notes?: string
}
