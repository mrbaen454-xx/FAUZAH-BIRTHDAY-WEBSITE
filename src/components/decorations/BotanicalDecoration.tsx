import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE, EDITORIAL_VIEWPORT } from '../../lib/animations'

interface BotanicalDecorationProps {
  glowPosition?: 'center' | 'top-right' | 'bottom-left'
  showFloralDivider?: boolean
  className?: string
}

const GLOW_STYLES: Record<
  NonNullable<BotanicalDecorationProps['glowPosition']>,
  string
> = {
  center:
    'radial-gradient(circle at 50% 45%, rgba(56, 33, 43, 0.36) 0%, rgba(17, 16, 19, 0) 68%)',
  'top-right':
    'radial-gradient(circle at 82% 20%, rgba(56, 33, 43, 0.38) 0%, rgba(17, 16, 19, 0) 62%)',
  'bottom-left':
    'radial-gradient(circle at 18% 82%, rgba(56, 33, 43, 0.34) 0%, rgba(17, 16, 19, 0) 62%)',
}

export function BotanicalDecoration({
  glowPosition = 'center',
  showFloralDivider = false,
  className = '',
}: BotanicalDecorationProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <div
        aria-hidden="true"
        style={{ backgroundImage: GLOW_STYLES[glowPosition] }}
        className={`pointer-events-none absolute inset-0 select-none ${className}`}
      />

      {showFloralDivider && (
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={EDITORIAL_VIEWPORT}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="pointer-events-none flex items-center justify-center gap-3 py-2 select-none"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-secondary/50 sm:w-20" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 text-secondary/75"
          >
            <path
              d="M12 3C13.8 7 17 10.2 21 12C17 13.8 13.8 17 12 21C10.2 17 7 13.8 3 12C7 10.2 10.2 7 12 3Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-secondary/50 sm:w-20" />
        </motion.div>
      )}
    </>
  )
}
