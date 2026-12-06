import * as React from 'react'
import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
} from '@ui-sdk/react/progress'

export type ProgressVariant = 'exp' | 'limit' | 'atb' | 'hp' | 'mp'

export interface ProgressProps {
  value: number
  max?: number
  variant?: ProgressVariant
  label?: React.ReactNode
  'aria-label'?: string
  className?: string
  style?: React.CSSProperties
}

export function Progress({
  value,
  max = 100,
  variant = 'exp',
  label,
  'aria-label': ariaLabel,
  className,
  style,
}: ProgressProps) {
  const isThin = variant === 'hp' || variant === 'mp'
  const isFull = value >= max

  return (
    <UiProgress
      value={value}
      max={max}
      aria-label={label ? undefined : (ariaLabel ?? 'Progress')}
      className={['mako-gauge', className].filter(Boolean).join(' ')}
      style={style}
    >
      {label && <UiProgressLabel>{label}</UiProgressLabel>}
      <UiProgressTrack
        className={isThin ? 'mako-gauge-track--thin' : 'mako-gauge-track--boxed'}
      >
        <UiProgressIndicator
          data-full={isFull ? 'true' : undefined}
          className={`mako-gauge-fill--${variant}`}
        />
      </UiProgressTrack>
    </UiProgress>
  )
}
