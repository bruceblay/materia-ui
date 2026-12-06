import * as React from 'react'
import { Input as UiInput } from '@ui-sdk/react/input'
import { Label as UiLabel } from '@ui-sdk/react/label'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'> {
  value?: string
  defaultValue?: string
}

export function Input({ className, ...rest }: InputProps) {
  return (
    <UiInput
      className={['mako-input', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className, ...rest }: LabelProps) {
  return (
    <UiLabel
      className={['mako-field-label', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
