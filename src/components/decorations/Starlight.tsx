import { motion, useReducedMotion } from 'framer-motion'

interface StarlightProps {
  density?: 'subtle' | 'medium'
  className?: string
}

interface StarConfig {
  id: string
  left: string
  top: string
  size: number
  duration: number
  delay: number
  opacity: number
}

const STAR_CONFIGS: readonly StarConfig[] = [
  { id: 's1', left: '14%', top: '16%', size: 15, duration: 4.4, delay: 0.3, opacity: 0.9 },
  { id: 's2', left: '76%', top: '14%', size: 17, duration: 5.2, delay: 1.4, opacity: 0.92 },
  { id: 's3', left: '48%', top: '11%', size: 12, duration: 5.8, delay: 2.2, opacity: 0.78 },
  { id: 's4', left: '89%', top: '38%', size: 14, duration: 4.8, delay: 0.9, opacity: 0.85 },
  { id: 's5', left: '9%', top: '68%', size: 13, duration: 6.0, delay: 1.8, opacity: 0.82 },
  { id: 's6', left: '66%', top: '78%', size: 16, duration: 5.0, delay: 2.7, opacity: 0.88 },
  { id: 's7', left: '31%', top: '84%', size: 12, duration: 5.6, delay: 0.6, opacity: 0.78 },
]

export function Starlight({
  density = 'medium',
  className = '',
}: StarlightProps) {
  const shouldReduceMotion = useReducedMotion()
  const stars = density === 'subtle' ? STAR_CONFIGS.slice(0, 4) : STAR_CONFIGS

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {stars.map((star, index) => (
        <motion.svg
          key={star.id}
          viewBox="0 0 24 24"
          fill="none"
          initial={{ opacity: star.opacity * 0.5 }}
          animate={
            shouldReduceMotion
              ? { opacity: star.opacity * 0.75 }
              : {
                  opacity: [star.opacity * 0.35, star.opacity, star.opacity * 0.4],
                  scale: [0.85, 1.2, 0.85],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: star.duration,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          className={`absolute text-secondary drop-shadow-[0_0_8px_rgba(198,167,123,0.65)] will-change-transform ${index >= 4 ? 'hidden sm:block' : ''}`}
        >
          <path
            d="M12 1L13.6 10.4L23 12L13.6 13.6L12 23L10.4 13.6L1 12L10.4 10.4L12 1Z"
            fill="currentColor"
          />
        </motion.svg>
      ))}
    </div>
  )
}
