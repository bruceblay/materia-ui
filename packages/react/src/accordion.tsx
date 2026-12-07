import * as React from 'react'
import {
  Accordion as UiAccordion,
  AccordionHeader as UiAccordionHeader,
  AccordionItem as UiAccordionItem,
  AccordionPanel as UiAccordionPanel,
  AccordionTrigger as UiAccordionTrigger,
} from '@ui-sdk/react/accordion'
import { playSound } from './sound'

export interface AccordionProps {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  multiple?: boolean
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

export function Accordion({
  value,
  defaultValue,
  onValueChange,
  multiple,
  disabled,
  className,
  style,
  children,
}: AccordionProps) {
  return (
    <UiAccordion
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => {
        playSound(next.length > 0 ? 'confirm' : 'cancel')
        onValueChange?.(next)
      }}
      multiple={multiple}
      disabled={disabled}
      style={style}
      className={['mako-window', 'mako-accordion', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </UiAccordion>
  )
}

export function AccordionItem({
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
    <UiAccordionItem
      value={value}
      disabled={disabled}
      className={['mako-accordion-item', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiAccordionItem>
  )
}

export function AccordionTrigger({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiAccordionHeader className="mako-accordion-header">
      <UiAccordionTrigger
        className={['mako-accordion-trigger', className]
          .filter(Boolean)
          .join(' ')}
      >
        <span>{children}</span>
        <svg
          className="mako-accordion-caret"
          viewBox="0 0 6 9"
          width="10"
          height="15"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="1" height="9" fill="currentColor" />
          <rect x="1" y="1" width="1" height="7" fill="currentColor" />
          <rect x="2" y="2" width="1" height="5" fill="currentColor" />
          <rect x="3" y="3" width="1" height="3" fill="currentColor" />
          <rect x="4" y="4" width="1" height="1" fill="currentColor" />
        </svg>
      </UiAccordionTrigger>
    </UiAccordionHeader>
  )
}

export function AccordionContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiAccordionPanel
      className={['mako-accordion-panel', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiAccordionPanel>
  )
}
