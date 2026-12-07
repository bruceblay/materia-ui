import * as React from 'react'
import {
  Tabs as UiTabs,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
} from '@ui-sdk/react/tabs'
import { playSound } from './sound'

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
  className?: string
  children: React.ReactNode
}

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  className,
  children,
}: TabsProps) {
  return (
    <UiTabs
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next != null) {
          playSound('cursor')
          onValueChange?.(next)
        }
      }}
      orientation={orientation}
      className={['mako-tabs', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiTabs>
  )
}

export interface TabsListProps {
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}

export function TabsList({
  'aria-label': ariaLabel,
  className,
  children,
}: TabsListProps) {
  return (
    <UiTabsList
      aria-label={ariaLabel}
      className={['mako-window', 'mako-tabs-list', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiTabsList>
  )
}

export interface TabProps {
  value: string
  disabled?: boolean
  className?: string
  children: React.ReactNode
}

export function Tab({ value, disabled, className, children }: TabProps) {
  return (
    <UiTabsTab
      value={value}
      disabled={disabled}
      className={['mako-tabs-tab', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiTabsTab>
  )
}

export interface TabsPanelProps {
  value: string
  className?: string
  children: React.ReactNode
}

export function TabsPanel({ value, className, children }: TabsPanelProps) {
  return (
    <UiTabsPanel
      value={value}
      className={['mako-window', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiTabsPanel>
  )
}
