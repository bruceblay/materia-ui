import * as React from 'react'
import { Listbox, ListboxItem } from '@ui-sdk/react/listbox'
import { playSound } from './sound'

export interface CommandListProps {
  /** Accessible name for the menu/command list. */
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Controlled selected command value. */
  value?: string | null
  /** Uncontrolled initial selected command value. */
  defaultValue?: string | null
  /** Fires when a command is selected via Enter, Space, or click. */
  onValueChange?: (value: string | null) => void
  /** Fires when keyboard highlight moves to a command. */
  onHighlight?: (value: string | null) => void
  /** Arrow-key direction. */
  orientation?: 'vertical' | 'horizontal'
  /** Render items in a multi-column grid (e.g. 2 for Items, 3 for Magic). */
  columns?: number
  /** Wrap around from last item to first. Defaults to true (classic JRPG feel). */
  loop?: boolean
  /** 'manual' moves the cursor with arrows and selects on Enter/Space; 'automatic' selects on focus. */
  activation?: 'manual' | 'automatic'
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

export function CommandList({
  value,
  defaultValue,
  onValueChange,
  onHighlight,
  orientation = 'vertical',
  columns,
  loop = true,
  activation = 'manual',
  className,
  style,
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: CommandListProps) {
  const classes = [
    'mako-list',
    orientation === 'horizontal' && 'mako-list--horizontal',
    columns && columns > 1 && 'mako-list--grid',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const gridStyle: React.CSSProperties | undefined =
    columns && columns > 1
      ? ({ '--mako-cols': columns } as React.CSSProperties)
      : undefined

  return (
    <Listbox
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (!Array.isArray(next)) {
          if (next != null) playSound('confirm')
          onValueChange?.(next)
        }
      }}
      onHighlight={(next) => {
        if (next != null) playSound('cursor')
        onHighlight?.(next)
      }}
      orientation={orientation}
      loop={loop}
      activation={activation}
      className={classes}
      style={{ ...gridStyle, ...style }}
    >
      {children}
    </Listbox>
  )
}

export interface CommandItemProps {
  value: string
  disabled?: boolean
  /** Optional leading icon (e.g. MateriaOrb). */
  icon?: React.ReactNode
  /** Optional right-aligned quantity or cost (e.g. ': 52' or '50'). */
  quantity?: React.ReactNode
  className?: string
  children: React.ReactNode
}

export function CommandItem({
  value,
  disabled,
  icon,
  quantity,
  className,
  children,
}: CommandItemProps) {
  return (
    <ListboxItem
      value={value}
      disabled={disabled}
      className={['mako-list-item', className].filter(Boolean).join(' ')}
    >
      {icon}
      <span>{children}</span>
      {quantity !== undefined && <span className="mako-list-item-qty">{quantity}</span>}
    </ListboxItem>
  )
}
