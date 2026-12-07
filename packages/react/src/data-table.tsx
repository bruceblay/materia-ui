import * as React from 'react'
import { Input } from './input'
import { Pagination } from './pagination'
import { playSound } from './sound'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table'
import { Window } from './window'

export interface DataTableColumn<T> {
  key: keyof T & string
  header: string
  sortable?: boolean
  align?: 'left' | 'right'
  render?: (row: T) => React.ReactNode
}

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: readonly DataTableColumn<T>[]
  data: readonly T[]
  /** Key used for search filtering (defaults to first column). */
  filterKey?: keyof T & string
  filterPlaceholder?: string
  pageSize?: number
  className?: string
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  filterKey,
  filterPlaceholder = 'Filter...',
  pageSize = 5,
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState('')
  const [sortKey, setSortKey] = React.useState<(keyof T & string) | null>(null)
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('asc')
  const [page, setPage] = React.useState(1)

  const searchField = filterKey ?? columns[0]?.key

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q || !searchField) return [...data]
    return data.filter((row) =>
      String(row[searchField] ?? '')
        .toLowerCase()
        .includes(q),
    )
  }, [data, query, searchField])

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av
      }
      const cmp = String(av ?? '').localeCompare(String(bv ?? ''))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const rows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize)

  const toggleSort = (key: keyof T & string) => {
    playSound('cursor')
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return (
    <div className={['mako-datatable', className].filter(Boolean).join(' ')}>
      <Window compact className="mako-datatable-toolbar">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder={filterPlaceholder}
          aria-label={filterPlaceholder}
          style={{ maxWidth: 240 }}
        />
        <span className="mako-muted">
          {sorted.length} {sorted.length === 1 ? 'entry' : 'entries'}
        </span>
      </Window>

      <Window compact style={{ padding: '6px 12px', overflowX: 'auto' }}>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  style={{ textAlign: col.align ?? 'left' }}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className="mako-datatable-sort"
                      onClick={() => toggleSort(col.key)}
                    >
                      <span>{col.header}</span>
                      {sortKey === col.key && (
                        <svg
                          viewBox="0 0 9 6"
                          width="11"
                          height="7"
                          shapeRendering="crispEdges"
                          aria-hidden="true"
                          style={{
                            transform:
                              sortDir === 'asc' ? 'rotate(180deg)' : undefined,
                            filter: 'drop-shadow(2px 2px 0 #000)',
                          }}
                        >
                          <rect x="0" y="0" width="9" height="1" fill="currentColor" />
                          <rect x="1" y="1" width="7" height="1" fill="currentColor" />
                          <rect x="2" y="2" width="5" height="1" fill="currentColor" />
                          <rect x="3" y="3" width="3" height="1" fill="currentColor" />
                          <rect x="4" y="4" width="1" height="1" fill="currentColor" />
                        </svg>
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length > 0 ? (
              rows.map((row, idx) => (
                <TableRow key={idx}>
                  {columns.map((col) => (
                    <TableCell
                      key={col.key}
                      style={{ textAlign: col.align ?? 'left' }}
                    >
                      {col.render ? col.render(row) : String(row[col.key] ?? '')}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="mako-muted">
                  No matching items.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Window>

      {pageCount > 1 && (
        <div className="mako-datatable-footer" style={{ marginTop: 8 }}>
          <Pagination
            pageCount={pageCount}
            page={safePage}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  )
}
