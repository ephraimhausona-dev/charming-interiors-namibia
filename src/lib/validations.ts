import { z } from 'zod'

export const bookingSchema = z.object({
  client_name: z.string().min(2, 'Name must be at least 2 characters'),
  client_email: z.string().email('Invalid email address'),
  client_phone: z.string().optional(),
  service_type: z.enum([
    'interior_design_consultation',
    'furniture_selection',
    'space_planning',
    '3d_visualization_review',
    'ar_walkthrough_session',
  ]),
  booking_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  time_slot: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format'),
  notes: z.string().optional(),
})

export const orderSchema = z.object({
  client_name: z.string().min(2),
  client_email: z.string().email(),
  client_phone: z.string().optional(),
  furniture_name: z.string().min(2),
  material: z.string().optional(),
  finish: z.string().optional(),
  dimensions: z.object({
    width: z.number().optional(),
    depth: z.number().optional(),
    height: z.number().optional(),
  }).optional(),
  special_notes: z.string().optional(),
  estimated_delivery: z.string().optional(),
})

export const orderTrackingSchema = z.object({
  order_ref: z.string().min(3, 'Enter your order reference'),
  client_email: z.string().email('Enter the email used when ordering'),
})

export type BookingInput = z.infer<typeof bookingSchema>
export type OrderInput = z.infer<typeof orderSchema>
export type OrderTrackingInput = z.infer<typeof orderTrackingSchema>
