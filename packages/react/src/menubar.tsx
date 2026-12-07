import * as React from 'react'
import { Menubar as UiMenubar } from '@ui-sdk/react/menubar'
import {
  Menu as UiMenu,
  MenuContent as UiMenuContent,
  MenuItem as UiMenuItem,
  MenuSeparator as UiMenuSeparator,
  MenuTrigger as UiMenuTrigger,
} from '@ui-sdk/react/menu'
import { playSound } from './sound'

export function Menubar({
  'aria-label': ariaLabel = 'Menu bar',
  className,
  children,
}: {
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenubar
      aria-label={ariaLabel}
      className={['mako-window', 'mako-menubar', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiMenubar>
  )
}

export function MenubarMenu({
  onAction,
  children,
}: {
  onAction?: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <UiMenu
      onAction={(val) => {
        playSound('confirm')
        onAction?.(val)
      }}
    >
      {children}
    </UiMenu>
  )
}

export function MenubarTrigger({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenuTrigger
      className={['mako-menubar-trigger', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiMenuTrigger>
  )
}

export function MenubarContent({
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

export function MenubarItem({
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

export function MenubarSeparator({ className }: { className?: string }) {
  return (
    <UiMenuSeparator
      className={['mako-separator', className].filter(Boolean).join(' ')}
    />
  )
}
