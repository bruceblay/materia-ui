import * as React from 'react'
import { playSound } from './sound'

export interface CalendarProps {
  /** Controlled selected date. */
  selected?: Date | null
  /** Uncontrolled initial selected date. */
  defaultSelected?: Date | null
  /** Fires when a day is chosen. */
  onSelect?: (date: Date) => void
  /** Initial visible month (defaults to selected date or today). */
  defaultMonth?: Date
  /** Optional predicate to disable specific dates. */
  disabledDate?: (date: Date) => boolean
  className?: string
}

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

function isSameDay(a: Date | null | undefined, b: Date): boolean {
  if (!a) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function buildMonthGrid(year: number, month: number): { date: Date; outside: boolean }[] {
  const firstOfMonth = new Date(year, month, 1)
  const startOffset = firstOfMonth.getDay()
  const grid: { date: Date; outside: boolean }[] = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(year, month, 1 - startOffset + i)
    grid.push({ date: d, outside: d.getMonth() !== month })
  }
  return grid
}

export function Calendar({
  selected: controlledSelected,
  defaultSelected = null,
  onSelect,
  defaultMonth,
  disabledDate,
  className,
}: CalendarProps) {
  const today = React.useMemo(() => new Date(), [])
  const [uncontrolledSelected, setUncontrolledSelected] =
    React.useState<Date | null>(defaultSelected)
  const selected =
    controlledSelected !== undefined ? controlledSelected : uncontrolledSelected

  const initialAnchor = defaultMonth ?? selected ?? today
  const [viewYear, setViewYear] = React.useState(initialAnchor.getFullYear())
  const [viewMonth, setViewMonth] = React.useState(initialAnchor.getMonth())

  const days = React.useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth],
  )

  const stepMonth = (delta: number) => {
    playSound('cursor')
    const next = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  const pickDate = (date: Date) => {
    if (disabledDate?.(date)) {
      playSound('error')
      return
    }
    playSound('confirm')
    if (controlledSelected === undefined) {
      setUncontrolledSelected(date)
    }
    if (date.getMonth() !== viewMonth || date.getFullYear() !== viewYear) {
      setViewYear(date.getFullYear())
      setViewMonth(date.getMonth())
    }
    onSelect?.(date)
  }

  return (
    <div
      role="application"
      aria-label={`${MONTHS[viewMonth]} ${viewYear}`}
      className={['mako-window', 'mako-calendar', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mako-calendar-header">
        <button
          type="button"
          className="mako-calendar-nav"
          aria-label="Previous month"
          onClick={() => stepMonth(-1)}
        >
          <svg
            viewBox="0 0 6 9"
            width="9"
            height="13"
            shapeRendering="crispEdges"
            aria-hidden="true"
            style={{ filter: 'drop-shadow(2px 2px 0 #000)' }}
          >
            <rect x="4" y="0" width="1" height="9" fill="currentColor" />
            <rect x="3" y="1" width="1" height="7" fill="currentColor" />
            <rect x="2" y="2" width="1" height="5" fill="currentColor" />
            <rect x="1" y="3" width="1" height="3" fill="currentColor" />
            <rect x="0" y="4" width="1" height="1" fill="currentColor" />
          </svg>
        </button>

        <div className="mako-calendar-month">
          {MONTHS[viewMonth]} {viewYear}
        </div>

        <button
          type="button"
          className="mako-calendar-nav"
          aria-label="Next month"
          onClick={() => stepMonth(1)}
        >
          <svg
            viewBox="0 0 6 9"
            width="9"
            height="13"
            shapeRendering="crispEdges"
            aria-hidden="true"
            style={{ filter: 'drop-shadow(2px 2px 0 #000)' }}
          >
            <rect x="0" y="0" width="1" height="9" fill="currentColor" />
            <rect x="1" y="1" width="1" height="7" fill="currentColor" />
            <rect x="2" y="2" width="1" height="5" fill="currentColor" />
            <rect x="3" y="3" width="1" height="3" fill="currentColor" />
            <rect x="4" y="4" width="1" height="1" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div className="mako-calendar-weekdays" role="row">
        {WEEKDAYS.map((day) => (
          <div key={day} role="columnheader" className="mako-calendar-weekday">
            {day}
          </div>
        ))}
      </div>

      <div className="mako-calendar-grid" role="grid">
        {days.map(({ date, outside }) => {
          const isSelected = isSameDay(selected, date)
          const isToday = isSameDay(today, date)
          const isDisabled = Boolean(disabledDate?.(date))
          return (
            <button
              key={date.toISOString()}
              type="button"
              className="mako-calendar-day"
              disabled={isDisabled}
              aria-pressed={isSelected}
              aria-label={date.toDateString()}
              data-outside={outside ? '' : undefined}
              data-today={isToday ? '' : undefined}
              data-selected={isSelected ? '' : undefined}
              onClick={() => pickDate(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
