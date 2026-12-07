import * as React from 'react'
import {
  Tooltip as UiTooltip,
  TooltipContent as UiTooltipContent,
  TooltipTrigger as UiTooltipTrigger,
} from '@ui-sdk/react/tooltip'

export interface TooltipProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Tooltip({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: TooltipProps) {
  return (
    <UiTooltip
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      {children}
    </UiTooltip>
  )
}

export function TooltipTrigger({
  children,
  ...rest
}: React.HTMLAttributes<HTMLElement> & {
  render?: React.ReactElement
  children?: React.ReactNode
}) {
  return <UiTooltipTrigger {...rest}>{children}</UiTooltipTrigger>
}

export function TooltipContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiTooltipContent
      sideOffset={8}
      className={['mako-window', 'mako-tooltip-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiTooltipContent>
  )
}
