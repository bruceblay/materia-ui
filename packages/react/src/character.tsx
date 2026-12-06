import * as React from 'react'
import { Gauge } from './gauge'
import { Window, type WindowProps } from './window'

export interface CharacterCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  level: number
  hp: number
  maxHp: number
  mp: number
  maxMp: number
  /** EXP progress 0..100 for the 'next level' bar. */
  expPercent?: number
  /** Limit gauge 0..100. */
  limitPercent?: number
  limitLevel?: number
  /** Optional portrait image URL or custom SVG/node. */
  portrait?: React.ReactNode
}

export function CharacterCard({
  name,
  level,
  hp,
  maxHp,
  mp,
  maxMp,
  expPercent,
  limitPercent,
  limitLevel = 1,
  portrait,
  className,
  ...rest
}: CharacterCardProps) {
  const isKo = hp <= 0
  return (
    <div
      className={['mako-character', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="mako-portrait">
        {typeof portrait === 'string' ? (
          <img src={portrait} alt={name} />
        ) : (
          portrait ?? <span className="mako-muted">{name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>

      <div style={{ display: 'grid', gap: 1 }}>
        <div className={isKo ? 'mako-red' : undefined}>{name}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr', alignItems: 'baseline', gap: 4 }}>
          <span className="mako-label">LV</span>
          <span className="mako-num">{level}</span>
        </div>
        <Gauge variant="hp" label="HP" value={hp} max={maxHp} />
        <Gauge variant="mp" label="MP" value={mp} max={maxMp} />
      </div>

      {(expPercent !== undefined || limitPercent !== undefined) && (
        <div style={{ display: 'grid', gap: 6 }}>
          {expPercent !== undefined && (
            <Gauge
              variant="exp"
              label="next level"
              value={expPercent}
              max={100}
              showValues={false}
              className="mako-gauge--indented"
            />
          )}
          {limitPercent !== undefined && (
            <Gauge
              variant="limit"
              label={
                <>
                  Limit level <span className="mako-num" style={{ marginLeft: 4 }}>{limitLevel}</span>
                </>
              }
              value={limitPercent}
              max={100}
              showValues={false}
              className="mako-gauge--indented"
            />
          )}
        </div>
      )}
    </div>
  )
}

export interface StatRow {
  label: string
  value: React.ReactNode
  delta?: number
}

export interface StatTableProps extends React.HTMLAttributes<HTMLDListElement> {
  rows: readonly StatRow[]
}

export function StatTable({ rows, className, style, ...rest }: StatTableProps) {
  return (
    <dl
      className={className}
      style={{ margin: 0, display: 'grid', gap: 4, ...style }}
      {...rest}
    >
      {rows.map((row) => (
        <div key={row.label} className="mako-stat-row">
          <dt className="mako-label--regular">{row.label}</dt>
          <dd style={{ margin: 0, display: 'inline-flex', gap: 8 }} className="mako-num">
            <span>{row.value}</span>
            {row.delta !== undefined && row.delta !== 0 && (
              <span className={row.delta > 0 ? 'mako-yellow' : 'mako-red'}>
                {row.delta > 0 ? `+${row.delta}` : row.delta}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export interface CounterProps extends Omit<WindowProps, 'children'> {
  items: ReadonlyArray<{ label: string; value: React.ReactNode }>
}

export function Counter({ items, ...rest }: CounterProps) {
  return (
    <Window compact {...rest}>
      <div style={{ display: 'grid', gap: 4 }}>
        {items.map((item) => (
          <div key={item.label} className="mako-stat-row">
            <span>{item.label}</span>
            <span className="mako-num">{item.value}</span>
          </div>
        ))}
      </div>
    </Window>
  )
}
