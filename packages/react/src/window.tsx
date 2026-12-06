import * as React from 'react'

export type WindowCorners = readonly [tl: string, tr: string, bl: string, br: string]

export interface WindowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Customize all four gradient corners like FF7's Config -> Window Color. */
  corners?: WindowCorners
  /** Tighter inner padding. */
  compact?: boolean
  /** No inner padding. */
  flush?: boolean
  /** Header title badge styling (e.g. Status, Config, Magic). */
  badge?: boolean
}

export function Window({
  corners,
  compact,
  flush,
  badge,
  className,
  style,
  children,
  ...rest
}: WindowProps) {
  const cornerStyle: React.CSSProperties | undefined = corners
    ? ({
        '--mako-win-tl': corners[0],
        '--mako-win-tr': corners[1],
        '--mako-win-bl': corners[2],
        '--mako-win-br': corners[3],
      } as React.CSSProperties)
    : undefined

  const classes = [
    'mako-window',
    compact && 'mako-window--compact',
    flush && 'mako-window--flush',
    badge && 'mako-window-badge',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} style={{ ...cornerStyle, ...style }} {...rest}>
      {children}
    </div>
  )
}

export interface CursorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Subtle stepped horizontal bob. */
  animated?: boolean
}

export function Cursor({ animated = true, className, ...rest }: CursorProps) {
  const classes = ['mako-cursor', animated && 'mako-cursor--animated', className]
    .filter(Boolean)
    .join(' ')
  return <span aria-hidden="true" className={classes} {...rest} />
}

export interface BannerProps extends WindowProps {}

export function Banner({ className, ...rest }: BannerProps) {
  return (
    <Window
      role="status"
      aria-live="polite"
      className={['mako-banner', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
