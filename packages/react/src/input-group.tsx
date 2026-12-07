import * as React from 'react'

export function InputGroup({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mako-input-group', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function InputGroupAddon({
  className,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={['mako-input-addon', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
