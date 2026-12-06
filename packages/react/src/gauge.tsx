import * as React from 'react'
import { Meter, MeterIndicator, MeterLabel, MeterTrack } from '@ui-sdk/react/meter'

export type GaugeVariant = 'hp' | 'mp' | 'exp' | 'limit' | 'atb'

export interface GaugeProps {
  variant: GaugeVariant
  value: number
  max?: number
  min?: number
  /** Visible label (e.g. 'HP', 'MP', 'next level', 'Limit level 2', 'TIME'). */
  label?: React.ReactNode
  /** Accessible label when `label` is omitted. */
  'aria-label'?: string
  /** Show numeric readout like `2067/2345` next to the label. */
  showValues?: boolean
  /** Custom value text override. */
  valueText?: React.ReactNode
  /** Highlight full state (Limit rainbow shimmer or ATB ready yellow). Auto-detected when value >= max. */
  full?: boolean
  className?: string
  style?: React.CSSProperties
}

export function Gauge({
  variant,
  value,
  max = 100,
  min = 0,
  label,
  'aria-label': ariaLabel,
  showValues = variant === 'hp' || variant === 'mp',
  valueText,
  full,
  className,
  style,
}: GaugeProps) {
  const isThin = variant === 'hp' || variant === 'mp'
  const isFull = full ?? value >= max
  const isLowHp = variant === 'hp' && max > 0 && value / max <= 0.25 && value > 0
  const isKo = variant === 'hp' && value <= 0

  const valueClass = [
    'mako-num',
    isKo && 'mako-red',
    isLowHp && 'mako-yellow',
  ]
    .filter(Boolean)
    .join(' ')

  if (isThin) {
    return (
      <Meter
        value={value}
        min={min}
        max={max}
        aria-label={label ? undefined : (ariaLabel ?? variant.toUpperCase())}
        className={['mako-gauge', 'mako-gauge--thin', className]
          .filter(Boolean)
          .join(' ')}
        style={style}
      >
        {label && <MeterLabel className="mako-label">{label}</MeterLabel>}
        <div className="mako-gauge-value-col">
          {(valueText !== undefined || showValues) && (
            <span className={valueClass}>
              {valueText ?? `${value}/${max}`}
            </span>
          )}
          <MeterTrack className="mako-gauge-track--thin">
            <MeterIndicator
              data-full={isFull ? 'true' : undefined}
              className={`mako-gauge-fill--${variant}`}
            />
          </MeterTrack>
        </div>
      </Meter>
    )
  }

  return (
    <Meter
      value={value}
      min={min}
      max={max}
      aria-label={label ? undefined : (ariaLabel ?? variant.toUpperCase())}
      className={['mako-gauge', className].filter(Boolean).join(' ')}
      style={style}
    >
      {(label || showValues || valueText) && (
        <div className="mako-gauge-header">
          {label && <MeterLabel>{label}</MeterLabel>}
          {(valueText !== undefined || showValues) && (
            <span className={valueClass}>
              {valueText ?? `${value}/${max}`}
            </span>
          )}
        </div>
      )}
      <MeterTrack className="mako-gauge-track--boxed">
        <MeterIndicator
          data-full={isFull ? 'true' : undefined}
          className={`mako-gauge-fill--${variant}`}
        />
      </MeterTrack>
    </Meter>
  )
}
