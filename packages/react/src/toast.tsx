import * as React from 'react'
import {
  Toast as UiToast,
  ToastAction as UiToastAction,
  ToastDescription as UiToastDescription,
  ToastRegion as UiToastRegion,
  ToastTitle as UiToastTitle,
  createToaster,
} from '@ui-sdk/react/toast'
import { playSound } from './sound'

function ToastSoundEffect() {
  React.useEffect(() => {
    playSound('toast')
  }, [])
  return null
}

export { createToaster }

export type ToasterInstance<T = React.ReactNode> = ReturnType<
  typeof createToaster<T>
>

export interface ToasterProps<T = React.ReactNode> {
  toaster: ToasterInstance<T>
  className?: string
}

export function Toaster<T = React.ReactNode>({
  toaster,
  className,
}: ToasterProps<T>) {
  return (
    <UiToastRegion
      toaster={toaster}
      className={['mako-toast-region', className].filter(Boolean).join(' ')}
    >
      {() => (
        <UiToast className="mako-window mako-toast">
          <ToastSoundEffect />
          <div style={{ display: 'grid', gap: 2 }}>
            <UiToastTitle className="mako-toast-title" />
            <UiToastDescription className="mako-toast-desc" />
          </div>
          <UiToastAction className="mako-button mako-button--ghost" />
        </UiToast>
      )}
    </UiToastRegion>
  )
}
