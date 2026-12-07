import * as React from 'react'
import {
  Dialog as UiDialog,
  DialogBackdrop as UiDialogBackdrop,
  DialogClose as UiDialogClose,
  DialogContent as UiDialogContent,
  DialogDescription as UiDialogDescription,
  DialogTitle as UiDialogTitle,
  DialogTrigger as UiDialogTrigger,
} from '@ui-sdk/react/dialog'
import { Window, type WindowProps } from './window'
import { playSound } from './sound'

export interface DialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open, defaultOpen, onOpenChange, children }: DialogProps) {
  return (
    <UiDialog
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? 'modalOpen' : 'cancel')
        onOpenChange?.(next)
      }}
    >
      {children}
    </UiDialog>
  )
}

export function DialogTrigger({
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <UiDialogTrigger
      className={['mako-button', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  showBackdrop?: boolean
}

export function DialogContent({
  showBackdrop = true,
  className,
  children,
  ...rest
}: DialogContentProps) {
  return (
    <>
      {showBackdrop && <UiDialogBackdrop className="mako-dialog-backdrop" />}
      <UiDialogContent
        className={['mako-window', 'mako-dialog-content', className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {children}
      </UiDialogContent>
    </>
  )
}

export function DialogTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <UiDialogTitle
      className={['mako-dialog-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DialogDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <UiDialogDescription
      className={['mako-dialog-body', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function DialogClose({
  className,
  ...rest
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & { value?: string }) {
  return (
    <UiDialogClose
      className={['mako-button', 'mako-button--ghost', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}

export interface DialogBoxProps extends Omit<WindowProps, 'children'> {
  /** Speaker name displayed at the top of the box. */
  speaker?: string
  /** Speech text. */
  text: string
  /** Reveal characters one by one like an RPG field message. */
  typewriter?: boolean
  /** Milliseconds per character when typewriter is enabled. */
  speedMs?: number
  /** Optional choices or actions rendered below the text. */
  children?: React.ReactNode
}

export function DialogBox({
  speaker,
  text,
  typewriter = false,
  speedMs = 24,
  children,
  ...rest
}: DialogBoxProps) {
  const [visibleCount, setVisibleCount] = React.useState(typewriter ? 0 : text.length)

  React.useEffect(() => {
    if (!typewriter) {
      setVisibleCount(text.length)
      return
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVisibleCount(text.length)
      return
    }
    setVisibleCount(0)
    const id = window.setInterval(() => {
      setVisibleCount((n) => {
        if (n >= text.length) {
          window.clearInterval(id)
          return text.length
        }
        return n + 1
      })
    }, speedMs)
    return () => window.clearInterval(id)
  }, [text, typewriter, speedMs])

  const shown = visibleCount < text.length ? text.slice(0, visibleCount) : text

  return (
    <Window
      onClick={() => {
        if (visibleCount < text.length) setVisibleCount(text.length)
      }}
      {...rest}
    >
      {speaker && <div className="mako-dialog-title">{speaker}</div>}
      <p className="mako-dialog-body">{shown}</p>
      {children}
    </Window>
  )
}
