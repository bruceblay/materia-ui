import * as React from 'react'
import {
  Popover as UiPopover,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as UiPopoverTrigger,
} from '@ui-sdk/react/popover'
import { playSound } from './sound'

export interface PopoverProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Popover({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: PopoverProps) {
  return (
    <UiPopover
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? 'modalOpen' : 'cancel')
        onOpenChange?.(next)
      }}
    >
      {children}
    </UiPopover>
  )
}

export function PopoverTrigger({
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <UiPopoverTrigger
      className={['mako-button', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function PopoverContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiPopoverContent
      sideOffset={8}
      className={['mako-window', 'mako-popover-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiPopoverContent>
  )
}

export function PopoverTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <UiPopoverTitle
      className={['mako-popover-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function PopoverDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <UiPopoverDescription
      className={['mako-popover-desc', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function PopoverClose({
  className,
  ...rest
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
  value?: string
}) {
  return (
    <UiPopoverClose
      className={['mako-button', 'mako-button--ghost', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}
