import * as React from 'react'
import { Separator as UiSeparator } from '@ui-sdk/react/separator'

export interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
  style?: React.CSSProperties
}

export function Separator({
  orientation = 'horizontal',
  className,
  style,
}: SeparatorProps) {
  return (
    <UiSeparator
      orientation={orientation}
      className={['mako-separator', className].filter(Boolean).join(' ')}
      style={style}
    />
  )
}
