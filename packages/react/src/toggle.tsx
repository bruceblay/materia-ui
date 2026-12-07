import * as React from 'react'
import {
  Toggle as UiToggle,
  ToggleGroup as UiToggleGroup,
} from '@ui-sdk/react/toggle'
import { playSound } from './sound'

export interface ToggleProps {
  value?: string
  pressed?: boolean
  defaultPressed?: boolean
  disabled?: boolean
  onPressedChange?: (pressed: boolean) => void
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}

export function Toggle({
  value,
  pressed,
  defaultPressed,
  disabled,
  onPressedChange,
  'aria-label': ariaLabel,
  className,
  children,
}: ToggleProps) {
  return (
    <UiToggle
      value={value}
      pressed={pressed}
      defaultPressed={pressed === undefined ? defaultPressed : undefined}
      disabled={disabled}
      aria-label={ariaLabel}
      onPressedChange={(next) => {
        playSound(next ? 'toggleOn' : 'toggleOff')
        onPressedChange?.(next)
      }}
      className={['mako-toggle', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiToggle>
  )
}

export interface ToggleGroupProps {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  multiple?: boolean
  disabled?: boolean
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}

export function ToggleGroup({
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  disabled,
  'aria-label': ariaLabel,
  className,
  children,
}: ToggleGroupProps) {
  return (
    <UiToggleGroup
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => {
        playSound(next.length > 0 ? 'toggleOn' : 'toggleOff')
        onValueChange?.(next)
      }}
      multiple={multiple}
      disabled={disabled}
      aria-label={ariaLabel}
      className={['mako-toggle-group', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiToggleGroup>
  )
}
