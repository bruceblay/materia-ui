import * as React from 'react'
import {
  Menu as UiMenu,
  MenuContent as UiMenuContent,
  MenuGroup as UiMenuGroup,
  MenuItem as UiMenuItem,
  MenuSeparator as UiMenuSeparator,
  MenuTrigger as UiMenuTrigger,
} from '@ui-sdk/react/menu'
import { playSound } from './sound'

export interface DropdownMenuProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onAction?: (value: string) => void
  children: React.ReactNode
}

export function DropdownMenu({
  open,
  defaultOpen,
  onOpenChange,
  onAction,
  children,
}: DropdownMenuProps) {
  return (
    <UiMenu
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? 'cursor' : 'cancel')
        onOpenChange?.(next)
      }}
      onAction={(val) => {
        playSound('confirm')
        onAction?.(val)
      }}
    >
      {children}
    </UiMenu>
  )
}

export function DropdownMenuTrigger({
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <UiMenuTrigger
      className={['mako-button', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DropdownMenuContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenuContent
      sideOffset={6}
      className={['mako-window', 'mako-menu-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiMenuContent>
  )
}

export function DropdownMenuItem({
  value,
  disabled,
  onSelect,
  className,
  children,
}: {
  value: string
  disabled?: boolean
  onSelect?: () => void
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenuItem
      value={value}
      disabled={disabled}
      onSelect={onSelect}
      className={['mako-menu-item', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiMenuItem>
  )
}

export function DropdownMenuGroup({
  children,
}: {
  children: React.ReactNode
}) {
  return <UiMenuGroup>{children}</UiMenuGroup>
}

export function DropdownMenuLabel({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      role="presentation"
      className={['mako-menu-label', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return (
    <UiMenuSeparator
      className={['mako-separator', className].filter(Boolean).join(' ')}
    />
  )
}
