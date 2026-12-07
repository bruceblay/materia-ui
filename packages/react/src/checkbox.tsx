import * as React from 'react'
import {
  Checkbox as UiCheckbox,
  CheckboxIndicator as UiCheckboxIndicator,
} from '@ui-sdk/react/checkbox'
import { playSound } from './sound'

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
  'aria-label'?: string
  className?: string
  children?: React.ReactNode
}

export function Checkbox({
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  'aria-label': ariaLabel,
  className,
  children,
}: CheckboxProps) {
  const box = (
    <UiCheckbox
      checked={checked}
      defaultChecked={checked === undefined ? defaultChecked : undefined}
      disabled={disabled}
      aria-label={children ? undefined : ariaLabel}
      onCheckedChange={(next) => {
        const checkedBool = Boolean(next)
        playSound(checkedBool ? 'toggleOn' : 'toggleOff')
        onCheckedChange?.(checkedBool)
      }}
      className="mako-checkbox"
    >
      <UiCheckboxIndicator className="mako-checkbox-indicator" />
    </UiCheckbox>
  )

  if (!children) return box

  return (
    <label className={['mako-checkbox-label', className].filter(Boolean).join(' ')}>
      {box}
      <span>{children}</span>
    </label>
  )
}
