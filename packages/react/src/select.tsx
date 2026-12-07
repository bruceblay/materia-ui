import * as React from 'react'
import {
  Select as UiSelect,
  SelectContent as UiSelectContent,
  SelectItem as UiSelectItem,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue,
} from '@ui-sdk/react/select'
import { playSound } from './sound'

export interface SelectProps {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  disabled?: boolean
  children: React.ReactNode
}

export function Select({
  value,
  defaultValue,
  onValueChange,
  disabled,
  children,
}: SelectProps) {
  return (
    <UiSelect
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => {
        if (!Array.isArray(next)) {
          if (next != null) playSound('confirm')
          onValueChange?.(next)
        }
      }}
      disabled={disabled}
    >
      {children}
    </UiSelect>
  )
}

export interface SelectTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label'?: string
}

export function SelectTrigger({
  className,
  children,
  ...rest
}: SelectTriggerProps) {
  return (
    <UiSelectTrigger
      className={['mako-select-trigger', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
      <svg
        className="mako-select-caret"
        viewBox="0 0 9 6"
        width="15"
        height="10"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="9" height="1" fill="currentColor" />
        <rect x="1" y="1" width="7" height="1" fill="currentColor" />
        <rect x="2" y="2" width="5" height="1" fill="currentColor" />
        <rect x="3" y="3" width="3" height="1" fill="currentColor" />
        <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      </svg>
    </UiSelectTrigger>
  )
}

export function SelectValue({
  placeholder,
}: {
  placeholder?: string
}) {
  return <UiSelectValue placeholder={placeholder} />
}

export function SelectContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiSelectContent
      sideOffset={4}
      className={['mako-window', 'mako-select-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiSelectContent>
  )
}

export function SelectItem({
  value,
  disabled,
  className,
  children,
}: {
  value: string
  disabled?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiSelectItem
      value={value}
      disabled={disabled}
      className={['mako-select-item', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiSelectItem>
  )
}
