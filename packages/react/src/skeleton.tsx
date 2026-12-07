import * as React from 'react'

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  width?: number | string
  height?: number | string
}

export function Skeleton({
  width,
  height = 20,
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={['mako-skeleton', className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
      {...rest}
    />
  )
}
