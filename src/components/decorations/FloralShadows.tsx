import { motion, useReducedMotion } from 'framer-motion'

interface FloralShadowsProps {
  className?: string
}

export function FloralShadows({ className = '' }: FloralShadowsProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 600 600"
        fill="none"
        initial={{ x: 0, y: 0 }}
        animate={
          shouldReduceMotion
            ? { x: 0, y: 0 }
            : {
                x: [0, 14, -8, 0],
                y: [0, -12, 8, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
        }
        className="absolute -top-16 -right-24 h-[28rem] w-[28rem] opacity-[0.42] blur-[1.5px] will-change-transform sm:h-[36rem] sm:w-[36rem]"
      >
        <path
          d="M520 40C420 130 350 240 310 380"
          stroke="#2A1720"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M440 120C360 110 290 150 250 220C330 225 400 185 440 120Z"
          fill="#2A1720"
        />
        <path
          d="M380 230C450 240 500 295 510 365C435 350 385 300 380 230Z"
          fill="#2A1720"
        />
        <path
          d="M340 280C260 285 200 340 180 415C265 405 320 355 340 280Z"
          fill="#2A1720"
        />
      </motion.svg>
    </div>
  )
}
