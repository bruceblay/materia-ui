import * as React from 'react'

export type BadgeVariant = 'default' | 'cyan' | 'yellow' | 'destructive'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({
  variant = 'default',
  className,
  ...rest
}: BadgeProps) {
  const classes = [
    'mako-badge',
    variant !== 'default' && `mako-badge--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <span className={classes} {...rest} />
}
