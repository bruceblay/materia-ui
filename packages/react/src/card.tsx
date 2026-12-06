import * as React from 'react'
import { Window, type WindowProps } from './window'

export function Card({ className, ...rest }: WindowProps) {
  return (
    <Window
      className={['mako-card', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function CardHeader({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mako-card-header', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function CardTitle({
  className,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={['mako-card-title', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function CardDescription({
  className,
  ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['mako-card-description', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function CardContent({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mako-card-content', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function CardFooter({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mako-card-footer', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
