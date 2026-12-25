import { ArrowLeft, ArrowRight } from 'lucide-react'

interface PageMeta {
  id: string
  label: string
}

interface PageNavigationProps {
  pages: readonly PageMeta[]
  currentIndex: number
  isTransitioning: boolean
  onPrev: () => void
  onNext: () => void
}

export function PageNavigation({
  pages,
  currentIndex,
  isTransitioning,
  onPrev,
  onNext,
}: PageNavigationProps) {
  const totalPages = pages.length
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalPages - 1
  const currentPage = pages[currentIndex]
  const progressPercent = ((currentIndex + 1) / totalPages) * 100

  return (
    <nav
      aria-label="Navigasi halaman cerita"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-secondary/30 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md"
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-4">
        {/* Left slot: Previous (circle icon on mobile, text on desktop) */}
        <div className="flex min-w-[3rem] items-center sm:min-w-[8.5rem]">
          {!isFirst && (
            <button
              type="button"
              onClick={onPrev}
              disabled={isTransitioning}
              aria-label="Previous page"
              className="group inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-secondary/35 bg-primary text-foreground transition-colors duration-300 hover:border-secondary hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:h-auto sm:w-auto sm:min-h-[44px] sm:gap-2 sm:rounded-xs sm:border-transparent sm:bg-transparent sm:px-3 sm:py-2 sm:text-xs sm:font-medium sm:tracking-[0.14em] sm:uppercase sm:text-muted sm:hover:bg-transparent sm:hover:text-foreground"
            >
              <ArrowLeft
                size={17}
                strokeWidth={1.65}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5 sm:h-[15px] sm:w-[15px]"
              />
              <span className="hidden sm:inline">Previous</span>
            </button>
          )}
        </div>

        {/* Center slot: Progress indicator */}
        <div className="flex shrink-0 flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5 text-overline text-[0.6875rem] text-foreground/85 sm:gap-2">
            <span className="text-secondary">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-muted">/</span>
            <span className="text-muted">
              {String(totalPages).padStart(2, '0')}
            </span>
            {currentPage && (
              <span className="hidden text-muted md:inline">
                · {currentPage.label}
              </span>
            )}
          </div>

          <div
            className="h-[1.5px] w-16 overflow-hidden bg-border sm:w-28 md:w-36"
            aria-hidden="true"
          >
            <div
              className="h-full bg-secondary transition-[width] duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Right slot: Next (circle icon on mobile, text on desktop) */}
        <div className="flex min-w-[3rem] items-center justify-end sm:min-w-[8.5rem]">
          {!isLast && (
            <button
              type="button"
              onClick={onNext}
              disabled={isTransitioning}
              aria-label="Next page"
              className="group inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-secondary/45 bg-primary text-foreground transition-colors duration-300 hover:border-secondary hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:h-auto sm:w-auto sm:min-h-[44px] sm:gap-2 sm:rounded-xs sm:bg-primary/80 sm:px-4 sm:py-2 sm:text-xs sm:font-medium sm:tracking-[0.14em] sm:uppercase"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight
                size={17}
                strokeWidth={1.65}
                aria-hidden="true"
                className="shrink-0 text-secondary transition-transform duration-300 group-hover:translate-x-0.5 sm:h-[15px] sm:w-[15px]"
              />
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
