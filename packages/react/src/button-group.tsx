import * as React from 'react'

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
}

export function ButtonGroup({
  orientation = 'horizontal',
  className,
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      className={['mako-button-group', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
