import * as React from 'react'

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string
}

export function Spinner({
  label = 'Loading',
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={['mako-spinner', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="mako-spinner-dot" aria-hidden="true" />
      <span className="mako-spinner-dot" aria-hidden="true" />
      <span className="mako-spinner-dot" aria-hidden="true" />
    </span>
  )
}
