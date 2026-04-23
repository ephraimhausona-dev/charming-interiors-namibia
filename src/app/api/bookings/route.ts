import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { bookingSchema } from '@/lib/validations'
import { resend, FROM_EMAIL } from '@/lib/resend'
import { SERVICE_TYPES } from '@/lib/constants'
import { format, parseISO } from 'date-fns'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = bookingSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('bookings')
      .insert([parsed.data])
      .select()
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Failed to save booking' }, { status: 500 })
    }

    // Send confirmation email (non-blocking — don't fail the booking if email fails)
    try {
      const serviceLabel = SERVICE_TYPES[parsed.data.service_type]
      const dateLabel = format(parseISO(parsed.data.booking_date), 'EEEE, d MMMM yyyy')

      await resend.emails.send({
        from: FROM_EMAIL,
        to: parsed.data.client_email,
        subject: 'Consultation Booking Received — Charming Interiors Namibia',
        html: `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2C2C2C;">
            <h1 style="font-size: 28px; margin-bottom: 8px;">Booking Received</h1>
            <p style="color: #5A5A5A; margin-bottom: 24px;">Thank you, ${parsed.data.client_name}. We will confirm your appointment shortly.</p>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; color: #5A5A5A; width: 120px;">Service</td><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC;">${serviceLabel}</td></tr>
              <tr><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; color: #5A5A5A;">Date</td><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC;">${dateLabel}</td></tr>
              <tr><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; color: #5A5A5A;">Time</td><td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC;">${parsed.data.time_slot}</td></tr>
            </table>
            <p style="color: #5A5A5A; font-size: 14px;">If you have any questions, reply to this email or contact us at hello@charminginteriors.na</p>
            <p style="margin-top: 32px; font-size: 12px; color: #aaa;">Charming Interiors Namibia · Windhoek, Namibia</p>
          </div>
        `,
      })
    } catch (emailErr) {
      console.error('Email send error (non-fatal):', emailErr)
    }

    return NextResponse.json({ booking: data }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get('date')

  if (!date) {
    return NextResponse.json({ taken_slots: [] })
  }

  const supabase = await createClient()
  const { data } = await supabase
    .from('bookings')
    .select('time_slot')
    .eq('booking_date', date)
    .neq('status', 'cancelled')

  const taken_slots = data?.map((b) => b.time_slot) ?? []
  return NextResponse.json({ taken_slots })
}
