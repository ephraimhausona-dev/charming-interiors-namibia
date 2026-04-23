'use client'

import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isBefore, isToday, isSunday, getDay } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { TIME_SLOTS } from '@/lib/constants'
import { Button } from '@/components/ui/Button'

interface DateTimeStepProps {
  selectedDate: string
  selectedSlot: string
  onDateChange: (date: string) => void
  onSlotChange: (slot: string) => void
  onNext: () => void
  onBack: () => void
}

export function DateTimeStep({ selectedDate, selectedSlot, onDateChange, onSlotChange, onNext, onBack }: DateTimeStepProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [takenSlots, setTakenSlots] = useState<string[]>([])

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPad = getDay(monthStart)

  useEffect(() => {
    if (!selectedDate) return
    fetch(`/api/bookings?date=${selectedDate}`)
      .then((r) => r.json())
      .then((data) => setTakenSlots(data.taken_slots || []))
      .catch(() => setTakenSlots([]))
  }, [selectedDate])

  const isDisabled = (d: Date) =>
    isBefore(d, new Date()) && !isToday(d) || isSunday(d)

  return (
    <div>
      <h2 className="font-serif text-2xl text-charcoal mb-6">Choose a date &amp; time.</h2>

      {/* Calendar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setCurrentMonth((m) => subMonths(m, 1))} className="p-1 hover:bg-sand rounded">
            <ChevronLeft size={16} />
          </button>
          <p className="text-sm font-medium text-charcoal">{format(currentMonth, 'MMMM yyyy')}</p>
          <button onClick={() => setCurrentMonth((m) => addMonths(m, 1))} className="p-1 hover:bg-sand rounded">
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d} className="text-xs text-charcoal-muted py-1">{d}</div>
          ))}
          {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
          {days.map((day) => {
            const dateStr = format(day, 'yyyy-MM-dd')
            const disabled = isDisabled(day)
            return (
              <button
                key={dateStr}
                disabled={disabled}
                onClick={() => { onDateChange(dateStr); onSlotChange('') }}
                className={clsx(
                  'py-1.5 text-sm rounded transition-colors',
                  disabled ? 'text-charcoal/20 cursor-not-allowed' :
                  selectedDate === dateStr ? 'bg-charcoal text-cream' :
                  'hover:bg-sand text-charcoal'
                )}
              >
                {format(day, 'd')}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-charcoal-muted mb-3">Available times</p>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((slot) => {
              const taken = takenSlots.includes(slot)
              return (
                <button
                  key={slot}
                  disabled={taken}
                  onClick={() => onSlotChange(slot)}
                  className={clsx(
                    'py-2 text-sm border transition-colors',
                    taken ? 'border-sand text-charcoal/20 cursor-not-allowed bg-sand/40' :
                    selectedSlot === slot ? 'border-charcoal bg-charcoal text-cream' :
                    'border-sand text-charcoal hover:border-charcoal/50'
                  )}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext} disabled={!selectedDate || !selectedSlot} className="flex-1 justify-center">
          Continue
        </Button>
      </div>
    </div>
  )
}
