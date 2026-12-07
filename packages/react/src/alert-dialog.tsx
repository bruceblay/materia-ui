import * as React from 'react'
import {
  AlertDialog as UiAlertDialog,
  AlertDialogBackdrop as UiAlertDialogBackdrop,
  AlertDialogClose as UiAlertDialogClose,
  AlertDialogContent as UiAlertDialogContent,
  AlertDialogDescription as UiAlertDialogDescription,
  AlertDialogTitle as UiAlertDialogTitle,
  AlertDialogTrigger as UiAlertDialogTrigger,
} from '@ui-sdk/react/alert-dialog'
import { playSound } from './sound'

export interface AlertDialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function AlertDialog({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: AlertDialogProps) {
  return (
    <UiAlertDialog
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? 'modalOpen' : 'cancel')
        onOpenChange?.(next)
      }}
    >
      {children}
    </UiAlertDialog>
  )
}

export function AlertDialogTrigger({
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <UiAlertDialogTrigger
      className={['mako-button', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function AlertDialogContent({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <>
      <UiAlertDialogBackdrop className="mako-dialog-backdrop" />
      <UiAlertDialogContent
        className={['mako-window', 'mako-dialog-content', className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {children}
      </UiAlertDialogContent>
    </>
  )
}

export function AlertDialogTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <UiAlertDialogTitle
      className={['mako-dialog-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function AlertDialogDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <UiAlertDialogDescription
      className={['mako-dialog-body', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function AlertDialogAction({
  className,
  onClick,
  ...rest
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'>) {
  return (
    <UiAlertDialogClose
      value="confirm"
      className={['mako-button', 'mako-button--ghost', className]
        .filter(Boolean)
        .join(' ')}
      onClick={(e) => {
        playSound('confirm')
        onClick?.(e)
      }}
      {...rest}
    />
  )
}

export function AlertDialogCancel({
  className,
  ...rest
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'>) {
  return (
    <UiAlertDialogClose
      value="cancel"
      className={['mako-button', 'mako-button--ghost', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}
