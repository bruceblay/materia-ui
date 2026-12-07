import * as React from 'react'
import { Label, type LabelProps } from './input'

export function Field({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mako-field', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function FieldLabel(props: LabelProps) {
  return <Label {...props} />
}

export function FieldDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['mako-field-desc', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function FieldError({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      role="alert"
      className={['mako-field-error', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
