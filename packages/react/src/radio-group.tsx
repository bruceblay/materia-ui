import * as React from 'react'
import { Radio, RadioGroup as UiRadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { playSound } from './sound'

export interface RadioGroupProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  disabled,
  'aria-label': ariaLabel,
  className,
  children,
}: RadioGroupProps) {
  return (
    <UiRadioGroup
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next != null) {
          playSound('confirm')
          onValueChange?.(next)
        }
      }}
      data-orientation={orientation}
      disabled={disabled}
      aria-label={ariaLabel}
      className={['mako-radio-group', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiRadioGroup>
  )
}

export interface RadioGroupItemProps {
  value: string
  disabled?: boolean
  className?: string
  children: React.ReactNode
}

export function RadioGroupItem({
  value,
  disabled,
  className,
  children,
}: RadioGroupItemProps) {
  return (
    <label className={['mako-radio-label', className].filter(Boolean).join(' ')}>
      <Radio value={value} disabled={disabled} className="mako-radio">
        <RadioIndicator className="mako-radio-indicator" />
      </Radio>
      <span>{children}</span>
    </label>
  )
}
