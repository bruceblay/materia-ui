import * as React from 'react'
import { Button as UiButton } from '@ui-sdk/react/button'
import { playSound, type SoundName } from './sound'

export type ButtonVariant = 'window' | 'ghost' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  /** Override click sound effect, or pass `false` to silence. */
  sound?: SoundName | false
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
}

export function Button({
  variant = 'window',
  size = 'md',
  className,
  disabled,
  sound,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'mako-button',
    variant === 'ghost' && 'mako-button--ghost',
    variant === 'destructive' && 'mako-button--destructive',
    size !== 'md' && `mako-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <UiButton
      className={classes}
      disabled={disabled}
      onClick={(e) => {
        if (sound !== false) {
          playSound(sound ?? (variant === 'destructive' ? 'error' : 'confirm'))
        }
        onClick?.(e)
      }}
      {...rest}
    >
      {children}
    </UiButton>
  )
}
