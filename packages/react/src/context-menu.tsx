import * as React from 'react'
import {
  Menu as UiMenu,
  MenuContent as UiMenuContent,
  MenuContextTrigger as UiMenuContextTrigger,
  MenuItem as UiMenuItem,
  MenuSeparator as UiMenuSeparator,
} from '@ui-sdk/react/menu'
import { playSound } from './sound'

export interface ContextMenuProps {
  onAction?: (value: string) => void
  children: React.ReactNode
}

export function ContextMenu({ onAction, children }: ContextMenuProps) {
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

export function ContextMenuTrigger({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenuContextTrigger
      tabIndex={0}
      className={['mako-context-trigger', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiMenuContextTrigger>
  )
}

export function ContextMenuContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiMenuContent
      className={['mako-window', 'mako-menu-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiMenuContent>
  )
}

export function ContextMenuItem({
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

export function ContextMenuSeparator({ className }: { className?: string }) {
  return (
    <UiMenuSeparator
      className={['mako-separator', className].filter(Boolean).join(' ')}
    />
  )
}
