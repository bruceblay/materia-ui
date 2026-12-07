import * as React from 'react'
import {
  Combobox as UiCombobox,
  ComboboxContent as UiComboboxContent,
  ComboboxInput as UiComboboxInput,
  ComboboxItem as UiComboboxItem,
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
} from '@ui-sdk/react/combobox'
import { playSound } from './sound'

export interface ComboboxProps {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  disabled?: boolean
  className?: string
  children: React.ReactNode
}

export function Combobox({
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  children,
}: ComboboxProps) {
  return (
    <div className={['mako-combobox', className].filter(Boolean).join(' ')}>
      <UiCombobox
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
      </UiCombobox>
    </div>
  )
}

export function ComboboxLabel({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiComboboxLabel
      className={['mako-field-label', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiComboboxLabel>
  )
}

export function ComboboxInput({
  placeholder,
  className,
}: {
  placeholder?: string
  className?: string
}) {
  return (
    <UiComboboxInput
      placeholder={placeholder}
      className={['mako-input', className].filter(Boolean).join(' ')}
    />
  )
}

export function ComboboxContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiComboboxContent
      sideOffset={6}
      className={['mako-window', 'mako-combobox-content', className]
        .filter(Boolean)
        .join(' ')}
    >
      <UiComboboxList className="mako-combobox-list">{children}</UiComboboxList>
    </UiComboboxContent>
  )
}

export function ComboboxItem({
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
    <UiComboboxItem
      value={value}
      disabled={disabled}
      className={['mako-combobox-item', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiComboboxItem>
  )
}
