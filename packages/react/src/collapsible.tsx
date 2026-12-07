import * as React from 'react'
import {
  Collapsible as UiCollapsible,
  CollapsiblePanel as UiCollapsiblePanel,
  CollapsibleTrigger as UiCollapsibleTrigger,
} from '@ui-sdk/react/collapsible'
import { playSound } from './sound'

export interface CollapsibleProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

export function Collapsible({
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  className,
  style,
  children,
}: CollapsibleProps) {
  return (
    <UiCollapsible
      open={open}
      defaultOpen={open === undefined ? defaultOpen : undefined}
      onOpenChange={(next) => {
        playSound(next ? 'confirm' : 'cancel')
        onOpenChange?.(next)
      }}
      disabled={disabled}
      style={style}
      className={['mako-window', 'mako-collapsible', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiCollapsible>
  )
}

export function CollapsibleTrigger({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiCollapsibleTrigger
      className={['mako-collapsible-trigger', className]
        .filter(Boolean)
        .join(' ')}
    >
      <span>{children}</span>
      <svg
        className="mako-accordion-caret"
        viewBox="0 0 6 9"
        width="10"
        height="15"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="1" height="9" fill="currentColor" />
        <rect x="1" y="1" width="1" height="7" fill="currentColor" />
        <rect x="2" y="2" width="1" height="5" fill="currentColor" />
        <rect x="3" y="3" width="1" height="3" fill="currentColor" />
        <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      </svg>
    </UiCollapsibleTrigger>
  )
}

export function CollapsibleContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiCollapsiblePanel
      className={['mako-collapsible-panel', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiCollapsiblePanel>
  )
}
