import * as React from 'react'
import {
  Popover as UiPopover,
  PopoverContent as UiPopoverContent,
  PopoverTrigger as UiPopoverTrigger,
} from '@ui-sdk/react/popover'
import { Calendar } from './calendar'
import { playSound } from './sound'

export interface DatePickerProps {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (date: Date) => void
  placeholder?: string
  formatDate?: (date: Date) => string
  disabledDate?: (date: Date) => boolean
  className?: string
}

function defaultFormat(d: Date): string {
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function DatePicker({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  placeholder = 'Pick a date',
  formatDate = defaultFormat,
  disabledDate,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState<Date | null>(defaultValue)
  const selected =
    controlledValue !== undefined ? controlledValue : uncontrolledValue

  return (
    <UiPopover
      open={open}
      onOpenChange={(next) => {
        playSound(next ? 'cursor' : 'cancel')
        setOpen(next)
      }}
    >
      <UiPopoverTrigger
        className={['mako-button', className].filter(Boolean).join(' ')}
      >
        <span>{selected ? formatDate(selected) : placeholder}</span>
      </UiPopoverTrigger>
      <UiPopoverContent sideOffset={6} className="mako-datepicker-content">
        <Calendar
          selected={selected}
          disabledDate={disabledDate}
          onSelect={(date) => {
            if (controlledValue === undefined) setUncontrolledValue(date)
            onValueChange?.(date)
            setOpen(false)
          }}
        />
      </UiPopoverContent>
    </UiPopover>
  )
}
