import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE } from '../../lib/animations'

type CornerPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

interface FloralCornerProps {
  position: CornerPosition
  variant?: 'rose' | 'botanical'
  className?: string
}

const POSITION_CLASSES: Record<CornerPosition, string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0 -scale-x-100',
  'bottom-left': 'bottom-0 left-0 -scale-y-100',
  'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
}

export function FloralCorner({
  position,
  variant = 'botanical',
  className = '',
}: FloralCornerProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${POSITION_CLASSES[position]} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                rotate: [0, 1.8, 0, -1.5, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.6 }
            : {
                opacity: { duration: 1.0, ease: EDITORIAL_EASE },
                rotate: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        style={{ transformOrigin: 'top left' }}
        className="h-28 w-28 opacity-85 sm:h-48 sm:w-48 sm:opacity-95 lg:h-64 lg:w-64 lg:opacity-100"
      >
        {variant === 'rose' ? (
          <svg viewBox="0 0 220 220" fill="none" className="h-full w-full">
            {/* Crisp Champagne Gold stems */}
            <path
              d="M-6 -4C32 22 68 58 96 112"
              stroke="#C6A77B"
              strokeOpacity="0.62"
              strokeWidth="1.3"
            />
            <path
              d="M28 24C54 20 82 28 104 46"
              stroke="#C6A77B"
              strokeOpacity="0.52"
              strokeWidth="1.1"
            />
            <path
              d="M44 40C38 72 44 102 60 128"
              stroke="#C6A77B"
              strokeOpacity="0.48"
              strokeWidth="1.1"
            />
            {/* Sculpted Rose Leaves */}
            <path
              d="M66 30C82 24 96 32 102 44C86 48 74 42 66 30Z"
              fill="#561E2B"
              fillOpacity="0.82"
              stroke="#C6A77B"
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
            <path
              d="M42 74C30 88 34 104 44 114C52 100 50 86 42 74Z"
              fill="#561E2B"
              fillOpacity="0.78"
              stroke="#C6A77B"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            {/* Sculpted Velvet Dark Rose Blossom */}
            <circle
              cx="26"
              cy="22"
              r="19"
              fill="#5E1D2A"
              fillOpacity="0.85"
              stroke="#C6A77B"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
            <path
              d="M26 6C35 10 39 18 36 27C31 33 21 33 17 27C13 19 18 9 26 6Z"
              fill="#7A2637"
              fillOpacity="0.9"
              stroke="#C6A77B"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
            <path
              d="M26 12C31 15 33 20 30 24C26 27 22 26 20 22C19 18 22 13 26 12Z"
              fill="#46131D"
              fillOpacity="0.95"
              stroke="#C6A77B"
              strokeOpacity="0.7"
              strokeWidth="0.8"
            />
            <circle cx="96" cy="112" r="2.2" fill="#C6A77B" fillOpacity="0.75" />
            <circle cx="104" cy="46" r="1.8" fill="#C6A77B" fillOpacity="0.68" />
          </svg>
        ) : (
          <svg viewBox="0 0 220 220" fill="none" className="h-full w-full">
            <path
              d="M-4 -4C36 18 74 52 104 102"
              stroke="#C6A77B"
              strokeOpacity="0.58"
              strokeWidth="1.2"
            />
            <path
              d="M24 14C54 12 82 22 106 38"
              stroke="#C6A77B"
              strokeOpacity="0.48"
              strokeWidth="1"
            />
            <path
              d="M18 30C18 60 28 88 46 112"
              stroke="#C6A77B"
              strokeOpacity="0.44"
              strokeWidth="1"
            />
            <path
              d="M58 22C74 16 88 22 94 34C78 38 66 32 58 22Z"
              fill="#501D28"
              fillOpacity="0.75"
              stroke="#C6A77B"
              strokeOpacity="0.55"
              strokeWidth="0.85"
            />
            <path
              d="M78 62C92 56 106 62 112 74C96 78 84 72 78 62Z"
              fill="#501D28"
              fillOpacity="0.72"
              stroke="#C6A77B"
              strokeOpacity="0.5"
              strokeWidth="0.85"
            />
            <path
              d="M32 64C22 78 24 92 34 102C42 88 40 74 32 64Z"
              fill="#501D28"
              fillOpacity="0.72"
              stroke="#C6A77B"
              strokeOpacity="0.5"
              strokeWidth="0.85"
            />
            <circle cx="104" cy="102" r="2.4" fill="#C6A77B" fillOpacity="0.75" />
            <circle cx="106" cy="38" r="2" fill="#C6A77B" fillOpacity="0.65" />
            <circle cx="46" cy="112" r="1.8" fill="#C6A77B" fillOpacity="0.6" />
          </svg>
        )}
      </motion.div>
    </div>
  )
}
