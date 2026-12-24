import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE } from '../../lib/animations'

interface OrnamentalFrameProps {
  variant?: 'double' | 'minimal'
  className?: string
}

function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none absolute h-4 w-4 text-secondary/65 sm:h-5 sm:w-5 ${className}`}
    >
      <path d="M1 12V1H12" stroke="currentColor" strokeWidth="1" />
      <path d="M4 9V4H9" stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.75" />
      <circle cx="4" cy="4" r="1.2" fill="currentColor" fillOpacity="0.8" />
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
      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
      className={`pointer-events-none absolute inset-2.5 border border-secondary/20 select-none sm:inset-5 lg:inset-7 ${className}`}
    >
      {variant === 'double' && (
        <div className="pointer-events-none absolute inset-1.5 border border-secondary/10 sm:inset-2" />
      )}

      <CornerFiligree className="-top-px -left-px" />
      <CornerFiligree className="-top-px -right-px rotate-90" />
      <CornerFiligree className="-bottom-px -left-px -rotate-90" />
      <CornerFiligree className="-bottom-px -right-px rotate-180" />
    </motion.div>
  )
}
