import * as React from 'react'
import { playSound } from './sound'

export interface ResizablePanelGroupProps {
  direction?: 'horizontal' | 'vertical'
  /** Initial percentage (15..85) of the first panel (default: 45). */
  defaultSplit?: number
  minSplit?: number
  maxSplit?: number
  /** Omit the outer Window bevel on the first pane (useful when nesting a ResizablePanelGroup). */
  bareFirst?: boolean
  /** Omit the outer Window bevel on the second pane (useful when nesting a ResizablePanelGroup). */
  bareSecond?: boolean
  className?: string
  style?: React.CSSProperties
  children: [React.ReactNode, React.ReactNode]
}

export function ResizablePanelGroup({
  direction = 'horizontal',
  defaultSplit = 45,
  minSplit = 20,
  maxSplit = 80,
  bareFirst = false,
  bareSecond = false,
  className,
  style,
  children,
}: ResizablePanelGroupProps) {
  const [split, setSplit] = React.useState(defaultSplit)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const clamp = (val: number) => Math.max(minSplit, Math.min(maxSplit, val))

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const onMove = (ev: PointerEvent) => {
      const ratio =
        direction === 'horizontal'
          ? ((ev.clientX - rect.left) / rect.width) * 100
          : ((ev.clientY - rect.top) / rect.height) * 100
      setSplit(clamp(Math.round(ratio)))
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const dec = direction === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
    const inc = direction === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
    if (e.key === dec) {
      e.preventDefault()
      playSound('cursor')
      setSplit((s) => clamp(s - 5))
    } else if (e.key === inc) {
      e.preventDefault()
      playSound('cursor')
      setSplit((s) => clamp(s + 5))
    }
  }

  const firstStyle: React.CSSProperties =
    direction === 'horizontal'
      ? { flex: `0 0 calc(${split}% - 5px)` }
      : { flex: `0 0 calc(${split}% - 5px)` }

  return (
    <div
      ref={containerRef}
      data-direction={direction}
      className={['mako-resizable', className].filter(Boolean).join(' ')}
      style={style}
    >
      <div
        className={
          bareFirst ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'
        }
        style={firstStyle}
      >
        {children[0]}
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'}
        aria-valuenow={split}
        aria-valuemin={minSplit}
        aria-valuemax={maxSplit}
        aria-label="Resize panels"
        className="mako-resizable-handle"
        onPointerDown={startDrag}
        onKeyDown={onKeyDown}
      />
      <div
        className={
          bareSecond ? 'mako-resizable-panel--bare' : 'mako-window mako-resizable-panel'
        }
        style={{ flex: 1 }}
      >
        {children[1]}
      </div>
    </div>
  )
}
