import * as React from 'react'

export function Breadcrumb({
  className,
  ...rest
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={['mako-breadcrumb', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function BreadcrumbList({
  className,
  ...rest
}: React.OlHTMLAttributes<HTMLOListElement>) {
  return (
    <ol
      className={['mako-breadcrumb-list', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function BreadcrumbItem({
  className,
  ...rest
}: React.LiHTMLAttributes<HTMLLIElement>) {
  return (
    <li
      className={['mako-breadcrumb-item', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function BreadcrumbLink({
  className,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={['mako-breadcrumb-link', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function BreadcrumbPage({
  className,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={['mako-breadcrumb-page', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function BreadcrumbSeparator({
  children = '›',
  className,
  ...rest
}: React.LiHTMLAttributes<HTMLLIElement>) {
  return (
    <li
      role="presentation"
      aria-hidden="true"
      className={['mako-breadcrumb-sep', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </li>
  )
}
