import * as React from 'react'
import { Window, type WindowProps } from './window'

export type AlertVariant = 'default' | 'warning' | 'destructive'

export interface AlertProps extends WindowProps {
  variant?: AlertVariant
}

export function Alert({
  variant = 'default',
  className,
  ...rest
}: AlertProps) {
  const classes = [
    'mako-alert',
    variant !== 'default' && `mako-alert--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <Window role="alert" className={classes} {...rest} />
}

export function AlertTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h5
      className={['mako-alert-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function AlertDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['mako-alert-description', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
