import { useState } from 'react'
import { motion } from 'framer-motion'
import { EDITORIAL_DURATION, EDITORIAL_EASE } from '../../lib/animations'
import { LuxuryCardFrame } from '../decorations/LuxuryCardFrame'
import { ShimmerGlow } from '../decorations/ShimmerGlow'
import { WaxSeal } from './WaxSeal'

interface InteractiveEnvelopeProps {
  recipientLine: string
  dateLabel: string
  onOpened: () => void
}

export function InteractiveEnvelope({
  recipientLine,
  dateLabel,
  onOpened,
}: InteractiveEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    window.setTimeout(onOpened, 720)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ duration: EDITORIAL_DURATION.base, ease: EDITORIAL_EASE }}
      className="mx-auto mt-12 max-w-2xl sm:mt-16"
    >
      <button
        type="button"
        onClick={handleOpen}
        disabled={isOpening}
        aria-label="Buka amplop surat untuk Fauzah Lathifha"
        className="group relative block w-full cursor-pointer touch-manipulation text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-secondary"
      >
        {/* Envelope body */}
        <div
          style={{ perspective: '1200px' }}
          className="relative overflow-hidden rounded-xs border border-secondary/55 bg-[#2A1720] px-6 py-12 shadow-[0_26px_64px_-14px_rgba(0,0,0,0.88),0_0_32px_-8px_rgba(198,167,123,0.22)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-secondary/85 sm:px-12 sm:py-24"
        >
          <ShimmerGlow tone="gold" position="center" />
          <LuxuryCardFrame />

          {/* Top animated flap */}
          <motion.div
            aria-hidden="true"
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: -165, opacity: 0.35 } : { rotateX: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-28 border-b border-secondary/25 bg-[#38212B]/90 shadow-subtle sm:h-44"
          >
            <svg
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0 0L300 165L600 0"
                fill="none"
                stroke="#C6A77B"
                strokeOpacity="0.3"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Envelope center wax seal & prompt */}
          <div className="relative z-10 flex flex-col items-center justify-center pt-8 text-center sm:pt-16">
            <WaxSeal
              isBreaking={isOpening}
              className="transition-transform duration-300 group-hover:scale-105"
            />

            <p className="text-overline mt-5 text-secondary sm:mt-6">
              {recipientLine}
            </p>
            <p className="font-display mt-2 text-2xl italic text-foreground sm:text-3xl">
              Sebuah Surat Untukmu
            </p>
            <p className="text-caption mt-2 text-muted">{dateLabel}</p>

            <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xs border border-secondary/40 bg-background/40 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-secondary transition-colors duration-300 group-hover:border-secondary group-hover:bg-background/60 sm:mt-7 sm:tracking-[0.16em]">
              {isOpening ? 'Membuka Surat...' : 'Ketuk untuk Membuka Surat'}
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  )
}
