import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { TOTAL_MEMORY_FRAMES } from '../../data/memories'
import { EDITORIAL_DURATION, EDITORIAL_EASE } from '../../lib/animations'
import type { MemoryItem } from '../../types/memory'

interface MemoryLightboxProps {
  memories: readonly MemoryItem[]
  selectedIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

function LightboxContent({ memory }: { memory: MemoryItem }) {
  const [imageError, setImageError] = useState(false)

  if (!imageError) {
    return (
      <img
        src={memory.image}
        alt={memory.alt}
        onError={() => setImageError(true)}
        className="max-h-[74vh] w-auto max-w-full rounded-xs object-contain shadow-editorial"
      />
    )
  }

  return (
    <div className="flex aspect-[3/4] max-h-[70vh] w-full max-w-md flex-col items-center justify-between rounded-xs border border-primary-foreground/20 bg-surface/10 p-8 text-center text-primary-foreground">
      <div className="flex w-full items-center justify-between text-overline text-primary-foreground/70">
        <span>Bingkai {memory.frameNumber}</span>
        <span>0{TOTAL_MEMORY_FRAMES}</span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-foreground/25">
          <Camera size={20} strokeWidth={1.35} aria-hidden="true" />
        </div>
        <p className="font-display text-2xl italic">{memory.caption}</p>
      </div>

      <span className="text-caption text-primary-foreground/65">
        {memory.image}
      </span>
    </div>
  )
}

export function MemoryLightbox({
  memories,
  selectedIndex,
  onClose,
  onChangeIndex,
}: MemoryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const isOpen = selectedIndex !== null
  const currentMemory =
    selectedIndex !== null ? memories[selectedIndex] ?? null : null

  const handlePrev = () => {
    if (selectedIndex === null) return
    onChangeIndex((selectedIndex - 1 + memories.length) % memories.length)
  }

  const handleNext = () => {
    if (selectedIndex === null) return
    onChangeIndex((selectedIndex + 1) % memories.length)
  }

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    closeButtonRef.current?.focus()

    return () => {
      previouslyFocused?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex(
          ((selectedIndex ?? 0) - 1 + memories.length) % memories.length,
        )
      } else if (event.key === 'ArrowRight') {
        onChangeIndex(((selectedIndex ?? 0) + 1) % memories.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, selectedIndex, memories.length, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {currentMemory && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Bingkai ${currentMemory.frameNumber} dari ${String(TOTAL_MEMORY_FRAMES).padStart(2, '0')}: ${currentMemory.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: EDITORIAL_DURATION.fast, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-background/95 p-4 text-foreground backdrop-blur-sm sm:p-8"
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="text-overline text-secondary">
              {currentMemory.frameNumber} /{' '}
              {String(TOTAL_MEMORY_FRAMES).padStart(2, '0')}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau foto"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border border-secondary/35 text-foreground/85 transition-colors hover:border-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Main image stage */}
          <div className="relative flex flex-1 items-center justify-center py-4">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                handlePrev()
              }}
              aria-label="Bingkai sebelumnya"
              className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border border-secondary/30 bg-surface/80 text-foreground/90 transition-colors hover:border-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:left-2"
            >
              <ChevronLeft size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[76vh] w-full max-w-4xl items-center justify-center px-11 sm:px-16"
            >
              <LightboxContent key={currentMemory.id} memory={currentMemory} />
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                handleNext()
              }}
              aria-label="Bingkai berikutnya"
              className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border border-secondary/30 bg-surface/80 text-foreground/90 transition-colors hover:border-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:right-2"
            >
              <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Bottom caption */}
          <div
            className="flex flex-col items-center gap-1 text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="font-display text-xl italic text-foreground sm:text-2xl">
              {currentMemory.caption}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
