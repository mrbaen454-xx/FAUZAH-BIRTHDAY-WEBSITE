import { motion, useReducedMotion } from 'framer-motion'

interface ShimmerGlowProps {
  tone?: 'gold' | 'burgundy'
  position?: 'center' | 'top-left' | 'bottom-right'
  className?: string
}

const POSITION_CLASSES: Record<
  NonNullable<ShimmerGlowProps['position']>,
  string
> = {
  center: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
  'top-left': '-left-16 -top-16',
  'bottom-right': '-right-16 -bottom-16',
}

export function ShimmerGlow({
  tone = 'gold',
  position = 'center',
  className = '',
}: ShimmerGlowProps) {
  const shouldReduceMotion = useReducedMotion()

  const gradient =
    tone === 'gold'
      ? 'radial-gradient(circle, rgba(198, 167, 123, 0.12) 0%, rgba(198, 167, 123, 0.03) 45%, rgba(17, 16, 19, 0) 72%)'
      : 'radial-gradient(circle, rgba(94, 35, 46, 0.28) 0%, rgba(56, 33, 43, 0.1) 48%, rgba(17, 16, 19, 0) 74%)'

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0.55, scale: 0.96 }}
      animate={
        shouldReduceMotion
          ? { opacity: 0.65, scale: 1 }
          : {
              opacity: [0.45, 0.85, 0.45],
              scale: [0.96, 1.06, 0.96],
            }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
      }
      style={{ backgroundImage: gradient }}
      className={`pointer-events-none absolute h-[22rem] w-[22rem] rounded-full select-none will-change-transform sm:h-[34rem] sm:w-[34rem] ${POSITION_CLASSES[position]} ${className}`}
    />
  )
}
