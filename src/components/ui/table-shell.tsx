import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { CustomSelect } from '@/components/ui/custom-select'

type TableShellProps = {
  children: ReactNode
  summaryText: string
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  previousLabel: string
  nextLabel: string
  getPageLabel: (page: number) => string
  pageSize?: number
  pageSizeOptions?: number[]
  onPageSizeChange?: (pageSize: number) => void
  pageSizeLabel?: string
  pageSizeAriaLabel?: string
  className?: string
}

export function TableShell({
  children,
  summaryText,
  currentPage,
  totalPages,
  onPageChange,
  previousLabel,
  nextLabel,
  getPageLabel,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  pageSizeLabel,
  pageSizeAriaLabel,
  className,
}: TableShellProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.dir() === 'rtl'

  const PreviousIcon = isRtl ? ChevronRight : ChevronLeft
  const NextIcon = isRtl ? ChevronLeft : ChevronRight
  const pageNumberFormatter = new Intl.NumberFormat(i18n.language)
  const normalizedPageSizeOptions = (pageSizeOptions ?? []).filter(
    (size, index, source) =>
      Number.isFinite(size) &&
      size > 0 &&
      Math.trunc(size) === size &&
      source.indexOf(size) === index
  )
  const showPageSizeSelector = Boolean(
    typeof pageSize === 'number' &&
      normalizedPageSizeOptions.length > 0 &&
      onPageSizeChange
  )
  const selectedPageSize =
    typeof pageSize === 'number' && pageSize > 0
      ? String(Math.trunc(pageSize))
      : String(normalizedPageSizeOptions[0] ?? '')

  return (
    <section className={className ?? 'overflow-hidden rounded-xl border border-border/80 bg-card'}>
      <div className="min-h-0 flex-1">{children}</div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          {showPageSizeSelector ? (
            <div className="flex items-center gap-1.5">
              {pageSizeLabel ? (
                <span className="text-[11px] font-medium text-muted-foreground md:text-xs">
                  {pageSizeLabel}
                </span>
              ) : null}
              <div className="w-18 min-w-18 md:w-20 md:min-w-20">
                <CustomSelect
                  
                  value={selectedPageSize}
                  ariaLabel={pageSizeAriaLabel}
                  className="h-8 rounded-lg px-2 py-1 text-xs md:text-xs"
                  contentClassName="rounded-lg p-1"
                  options={normalizedPageSizeOptions.map((size) => ({
                    value: String(size),
                    label: pageNumberFormatter.format(size),
                  }))}
                  onValueChange={(value) => {
                    const parsed = Number(value)
                    if (!Number.isFinite(parsed) || parsed <= 0) {
                      return
                    }
                    onPageSizeChange?.(Math.trunc(parsed))
                  }}
                />
              </div>
            </div>
          ) : null}
          <p className="text-xs font-medium text-muted-foreground">{summaryText}</p>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            className="size-7"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            aria-label={previousLabel}
          >
            <PreviousIcon className="size-3.5" />
          </Button>

          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1
            const isActive = page === currentPage

            return (
              <Button
                key={page}
                type="button"
                variant={isActive ? 'default' : 'outline'}
                size="icon-xs"
                className="size-7 text-xs"
                onClick={() => onPageChange(page)}
                aria-label={getPageLabel(page)}
              >
                {pageNumberFormatter.format(page)}
              </Button>
            )
          })}

          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            className="size-7"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            aria-label={nextLabel}
          >
            <NextIcon className="size-3.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
