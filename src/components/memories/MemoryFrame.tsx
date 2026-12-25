import { useState } from 'react'
import { Camera } from 'lucide-react'
import { TOTAL_MEMORY_FRAMES } from '../../data/memories'
import type { MemoryItem } from '../../types/memory'
import { LuxuryCardFrame } from '../decorations/LuxuryCardFrame'

interface MemoryFrameProps {
  memory: MemoryItem
  index: number
  aspectClassName: string
  onSelect: (index: number) => void
  className?: string
  priority?: boolean
}

export function MemoryFrame({
  memory,
  index,
  aspectClassName,
  onSelect,
  className = '',
  priority = false,
}: MemoryFrameProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <figure className={`group ${className}`}>
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`Lihat Bingkai ${memory.frameNumber} dari ${String(TOTAL_MEMORY_FRAMES).padStart(2, '0')}: ${memory.caption}`}
        className="block w-full cursor-pointer touch-manipulation text-left transition-transform duration-200 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      >
        <div className="relative rounded-xs border border-secondary/45 bg-surface p-2 shadow-[0_18px_46px_-14px_rgba(0,0,0,0.75),0_0_20px_-8px_rgba(198,167,123,0.16)] transition-all duration-500 group-hover:border-secondary/85 group-hover:shadow-[0_22px_54px_-12px_rgba(0,0,0,0.85),0_0_28px_-6px_rgba(198,167,123,0.3)] sm:p-3">
          <LuxuryCardFrame doubleBorder={false} />
          <div
            className={`relative w-full overflow-hidden border border-secondary/30 bg-background ${aspectClassName}`}
          >
          {!imageError ? (
            <>
              <img
                src={memory.image}
                alt={memory.alt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={() => setImageError(false)}
                onError={() => setImageError(true)}
                style={{ objectPosition: memory.objectPosition ?? 'center center' }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              {/* Soft warm editorial lighting on hover */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(198, 167, 123, 0.24) 0%, rgba(94, 35, 46, 0.16) 55%, rgba(17, 16, 19, 0.28) 100%)',
                }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-between bg-surface p-5 text-center sm:p-7">
              <div className="flex w-full items-center justify-between text-overline text-[0.6875rem]">
                <span>Bingkai {memory.frameNumber}</span>
                <span>0{TOTAL_MEMORY_FRAMES}</span>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-primary/75 transition-colors duration-300 group-hover:border-primary/40 group-hover:text-primary">
                  <Camera size={18} strokeWidth={1.35} aria-hidden="true" />
                </div>
                <p className="font-display text-lg italic text-foreground/85 sm:text-xl">
                  {memory.caption}
                </p>
              </div>

              <div className="w-full border-t border-border/70 pt-2.5">
                <span className="text-caption text-[0.75rem]">
                  Ketuk untuk membuka bingkai
                </span>
              </div>
            </div>
          )}
          </div>
        </div>
      </button>

      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-0.5">
        <span className="font-display text-lg leading-snug text-foreground sm:text-xl">
          {memory.caption}
        </span>
        <span className="text-overline shrink-0 text-[0.65rem] text-secondary/85 sm:text-[0.6875rem]">
          Bingkai {memory.frameNumber} / {String(TOTAL_MEMORY_FRAMES).padStart(2, '0')}
        </span>
      </figcaption>
    </figure>
  )
}
