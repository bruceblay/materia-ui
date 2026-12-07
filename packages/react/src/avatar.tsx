import * as React from 'react'
import {
  Avatar as UiAvatar,
  AvatarFallback as UiAvatarFallback,
  AvatarImage as UiAvatarImage,
} from '@ui-sdk/react/avatar'

export type AvatarSize = 'sm' | 'md' | 'lg'

export interface AvatarProps {
  size?: AvatarSize
  className?: string
  children: React.ReactNode
}

export function Avatar({ size = 'md', className, children }: AvatarProps) {
  const classes = [
    'mako-avatar',
    size !== 'md' && `mako-avatar--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return <UiAvatar className={classes}>{children}</UiAvatar>
}

export function AvatarImage({
  className,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <UiAvatarImage
      className={['mako-avatar-image', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function AvatarFallback({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiAvatarFallback
      className={['mako-avatar-fallback', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiAvatarFallback>
  )
}
