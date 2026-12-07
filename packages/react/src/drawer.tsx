import * as React from 'react'
import {
  Drawer as UiDrawer,
  DrawerBackdrop as UiDrawerBackdrop,
  DrawerClose as UiDrawerClose,
  DrawerContent as UiDrawerContent,
  DrawerDescription as UiDrawerDescription,
  DrawerTitle as UiDrawerTitle,
  DrawerTrigger as UiDrawerTrigger,
} from '@ui-sdk/react/drawer'
import { playSound } from './sound'

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom'

export interface DrawerProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  side?: DrawerSide
  children: React.ReactNode
}

export function Drawer({
  open,
  defaultOpen,
  onOpenChange,
  side = 'right',
  children,
}: DrawerProps) {
  return (
    <UiDrawer
      open={open}
      defaultOpen={open === undefined ? defaultOpen : undefined}
      onOpenChange={(next) => {
        playSound(next ? 'modalOpen' : 'cancel')
        onOpenChange?.(next)
      }}
      side={side}
    >
      {children}
    </UiDrawer>
  )
}

export function DrawerTrigger({
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <UiDrawerTrigger
      className={['mako-button', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DrawerContent({
  frameless = false,
  className,
  children,
}: {
  frameless?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <>
      <UiDrawerBackdrop className="mako-drawer-backdrop" />
      <UiDrawerContent
        className={[
          frameless ? 'mako-drawer-content--frameless' : 'mako-window',
          'mako-drawer-content',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </UiDrawerContent>
    </>
  )
}

export function DrawerTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <UiDrawerTitle
      className={['mako-drawer-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DrawerDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <UiDrawerDescription
      className={['mako-drawer-desc', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DrawerClose({
  className,
  ...rest
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
  value?: string
}) {
  return (
    <UiDrawerClose
      className={['mako-button', 'mako-button--ghost', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}
