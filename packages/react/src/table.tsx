import * as React from 'react'

export function Table({
  className,
  ...rest
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <table
      className={['mako-table', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export function TableHeader(
  props: React.HTMLAttributes<HTMLTableSectionElement>,
) {
  return <thead {...props} />
}

export function TableBody(
  props: React.HTMLAttributes<HTMLTableSectionElement>,
) {
  return <tbody {...props} />
}

export function TableRow(props: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr {...props} />
}

export function TableHead({
  numeric,
  className,
  ...rest
}: React.ThHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }) {
  return (
    <th
      className={[numeric && 'mako-table-num', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}

export function TableCell({
  numeric,
  className,
  children,
  ...rest
}: React.TdHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }) {
  return (
    <td
      className={[numeric && 'mako-table-num', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {numeric ? <span className="mako-num">{children}</span> : children}
    </td>
  )
}
