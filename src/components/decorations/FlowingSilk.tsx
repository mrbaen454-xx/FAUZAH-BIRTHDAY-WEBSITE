import { motion, useReducedMotion } from 'framer-motion'

interface FlowingSilkProps {
  className?: string
}

export function FlowingSilk({ className = '' }: FlowingSilkProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        initial={{ opacity: 0.35 }}
        animate={
          shouldReduceMotion
            ? { opacity: 0.35 }
            : {
                y: [0, -14, 6, 0],
                scale: [1, 1.02, 0.99, 1],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
        }
        className="h-full w-full opacity-40 will-change-transform"
      >
        <defs>
          <linearGradient id="silk-burgundy-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38212B" stopOpacity="0" />
            <stop offset="45%" stopColor="#4A1B24" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#38212B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silk-burgundy-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38212B" stopOpacity="0" />
            <stop offset="50%" stopColor="#5E232E" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1D191D" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-120 260C180 120 460 420 820 280C1140 155 1340 310 1560 220L1560 540C1300 620 1060 430 760 550C440 675 160 410 -120 530Z"
          fill="url(#silk-burgundy-1)"
        />
        <path
          d="M-140 520C210 390 520 690 880 510C1160 370 1350 560 1580 460L1580 780C1280 860 1020 650 700 780C380 910 120 640 -140 760Z"
          fill="url(#silk-burgundy-2)"
        />
      </motion.svg>
    </div>
  )
}
