import * as React from 'react'
import {
  HoverCard as UiHoverCard,
  HoverCardContent as UiHoverCardContent,
  HoverCardTrigger as UiHoverCardTrigger,
} from '@ui-sdk/react/hover-card'

export interface HoverCardProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function HoverCard({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: HoverCardProps) {
  return (
    <UiHoverCard
      open={open}
      defaultOpen={open === undefined ? defaultOpen : undefined}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      {children}
    </UiHoverCard>
  )
}

export function HoverCardTrigger({
  className,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <UiHoverCardTrigger
      className={['mako-hover-trigger', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function HoverCardContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiHoverCardContent
      sideOffset={8}
      className={['mako-window', 'mako-hover-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiHoverCardContent>
  )
}
