import * as React from 'react'
import {
  Pagination as UiPagination,
  PaginationEllipsis as UiPaginationEllipsis,
  PaginationItem as UiPaginationItem,
  PaginationLink as UiPaginationLink,
  PaginationList as UiPaginationList,
  PaginationNext as UiPaginationNext,
  PaginationPrevious as UiPaginationPrevious,
} from '@ui-sdk/react/pagination'
import { playSound } from './sound'

export interface PaginationProps {
  pageCount: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  'aria-label'?: string
  className?: string
}

export function Pagination({
  pageCount,
  page,
  defaultPage = 1,
  onPageChange,
  'aria-label': ariaLabel = 'Pagination',
  className,
}: PaginationProps) {
  return (
    <UiPagination
      pageCount={pageCount}
      page={page}
      defaultPage={page === undefined ? defaultPage : undefined}
      onPageChange={(next) => {
        playSound('confirm')
        onPageChange?.(next)
      }}
      aria-label={ariaLabel}
      className={['mako-window', 'mako-window--compact', className]
        .filter(Boolean)
        .join(' ')}
    >
      <UiPaginationList className="mako-pagination-list">
        {({ items }) => (
          <>
            <UiPaginationItem>
              <UiPaginationPrevious className="mako-pagination-btn mako-pagination-btn--step">
                <svg
                  viewBox="0 0 6 9"
                  width="9"
                  height="13"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                  style={{ filter: 'drop-shadow(2px 2px 0 #000)' }}
                >
                  <rect x="4" y="0" width="1" height="9" fill="currentColor" />
                  <rect x="3" y="1" width="1" height="7" fill="currentColor" />
                  <rect x="2" y="2" width="1" height="5" fill="currentColor" />
                  <rect x="1" y="3" width="1" height="3" fill="currentColor" />
                  <rect x="0" y="4" width="1" height="1" fill="currentColor" />
                </svg>
                <span>Prev</span>
              </UiPaginationPrevious>
            </UiPaginationItem>

            {items.map((item) => (
              <UiPaginationItem key={item}>
                {typeof item === 'number' ? (
                  <UiPaginationLink
                    page={item}
                    className="mako-pagination-btn"
                  />
                ) : (
                  <UiPaginationEllipsis className="mako-pagination-ellipsis">
                    ...
                  </UiPaginationEllipsis>
                )}
              </UiPaginationItem>
            ))}

            <UiPaginationItem>
              <UiPaginationNext className="mako-pagination-btn mako-pagination-btn--step">
                <span>Next</span>
                <svg
                  viewBox="0 0 6 9"
                  width="9"
                  height="13"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                  style={{ filter: 'drop-shadow(2px 2px 0 #000)' }}
                >
                  <rect x="0" y="0" width="1" height="9" fill="currentColor" />
                  <rect x="1" y="1" width="1" height="7" fill="currentColor" />
                  <rect x="2" y="2" width="1" height="5" fill="currentColor" />
                  <rect x="3" y="3" width="1" height="3" fill="currentColor" />
                  <rect x="4" y="4" width="1" height="1" fill="currentColor" />
                </svg>
              </UiPaginationNext>
            </UiPaginationItem>
          </>
        )}
      </UiPaginationList>
    </UiPagination>
  )
}
