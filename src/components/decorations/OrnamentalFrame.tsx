import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE } from '../../lib/animations'

interface OrnamentalFrameProps {
  variant?: 'double' | 'minimal'
  className?: string
}

function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none absolute h-6 w-6 text-secondary/85 drop-shadow-[0_0_6px_rgba(198,167,123,0.35)] sm:h-8 sm:w-8 ${className}`}
    >
      <path d="M1 20V1H20" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5.5 14V5.5H14" stroke="currentColor" strokeOpacity="0.7" strokeWidth="0.9" />
      <path d="M5.5 5.5L9.5 9.5" stroke="currentColor" strokeOpacity="0.65" strokeWidth="0.8" />
      <path d="M5.5 3.5L7.5 5.5L5.5 7.5L3.5 5.5Z" fill="currentColor" />
    </svg>
  )
}

export function OrnamentalFrame({
  variant = 'double',
  className = '',
}: OrnamentalFrameProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={`pointer-events-none absolute inset-2.5 border border-secondary/45 shadow-[inset_0_0_32px_rgba(198,167,123,0.06)] select-none sm:inset-5 lg:inset-7 ${className}`}
    >
      {variant === 'double' && (
        <div className="pointer-events-none absolute inset-1.5 border border-secondary/25 sm:inset-2" />
      )}

      <CornerFiligree className="-top-px -left-px" />
      <CornerFiligree className="-top-px -right-px rotate-90" />
      <CornerFiligree className="-bottom-px -left-px -rotate-90" />
      <CornerFiligree className="-bottom-px -right-px rotate-180" />
    </motion.div>
  )
}
