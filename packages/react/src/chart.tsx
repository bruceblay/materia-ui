import * as React from 'react'
import type { GaugeVariant } from './gauge'

export interface ChartDatum {
  label: string
  value: number
  max?: number
  variant?: GaugeVariant
  valueText?: string
}

export interface ChartProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  data: readonly ChartDatum[]
  /** Shared maximum scale across bars (defaults to highest value in data). */
  max?: number
  /** Height of the chart plot area in pixels (default: 180). */
  height?: number
}

export function Chart({
  title,
  data,
  max,
  height = 180,
  className,
  ...rest
}: ChartProps) {
  const computedMax =
    max ?? Math.max(1, ...data.map((d) => d.max ?? d.value))
  const midTick = Math.round(computedMax / 2)

  return (
    <div
      role="img"
      aria-label={typeof title === 'string' ? title : 'Bar chart'}
      className={['mako-window', 'mako-chart', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {title && <h3 className="mako-chart-title">{title}</h3>}
      <div className="mako-chart-frame">
        <div className="mako-chart-yaxis" aria-hidden="true">
          <span>{computedMax}</span>
          <span>{midTick}</span>
          <span>0</span>
        </div>

        <div className="mako-chart-plot">
          <div className="mako-chart-area" style={{ height }}>
            {data.map((item) => {
              const barMax = item.max ?? computedMax
              const pct = Math.max(0, Math.min(100, (item.value / barMax) * 100))
              const variant = item.variant ?? 'hp'
              const isFull = pct >= 100
              return (
                <div key={item.label} className="mako-chart-col">
                  <span className="mako-chart-value">
                    {item.valueText ?? item.value}
                  </span>
                  <div
                    role="meter"
                    aria-label={item.label}
                    aria-valuenow={item.value}
                    aria-valuemin={0}
                    aria-valuemax={barMax}
                    className={`mako-chart-bar mako-chart-fill--${variant}`}
                    data-full={isFull ? 'true' : undefined}
                    style={{ height: `${Math.round((pct / 100) * (height - 52))}px` }}
                  />
                </div>
              )
            })}
          </div>

          <div className="mako-chart-xaxis">
            {data.map((item) => (
              <span key={item.label} className="mako-chart-label">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
