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
                rotate: [0, 1.4, 0, -1.2, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.6 }
            : {
                opacity: { duration: 1.1, ease: EDITORIAL_EASE },
                rotate: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        style={{ transformOrigin: 'top left' }}
        className="h-24 w-24 opacity-65 sm:h-44 sm:w-44 sm:opacity-90 lg:h-60 lg:w-60 lg:opacity-100"
      >
        {variant === 'rose' ? (
          <svg viewBox="0 0 220 220" fill="none" className="h-full w-full">
            {/* Fine botanical stem */}
            <path
              d="M-6 -4C32 22 68 58 96 112"
              stroke="#C6A77B"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M28 24C54 20 82 28 104 46"
              stroke="#C6A77B"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <path
              d="M44 40C38 72 44 102 60 128"
              stroke="#C6A77B"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            {/* Dark Rose Leaves */}
            <path
              d="M66 30C82 24 96 32 102 44C86 48 74 42 66 30Z"
              fill="#38212B"
              fillOpacity="0.55"
              stroke="#C6A77B"
              strokeOpacity="0.22"
              strokeWidth="0.7"
            />
            <path
              d="M42 74C30 88 34 104 44 114C52 100 50 86 42 74Z"
              fill="#38212B"
              fillOpacity="0.5"
              stroke="#C6A77B"
              strokeOpacity="0.2"
              strokeWidth="0.7"
            />
            {/* Dark Rose Blossom */}
            <circle
              cx="26"
              cy="22"
              r="18"
              fill="#4A1B24"
              fillOpacity="0.55"
            />
            <path
              d="M26 7C34 10 38 18 35 26C31 32 21 32 17 26C14 19 18 10 26 7Z"
              fill="#5E232E"
              fillOpacity="0.65"
              stroke="#C6A77B"
              strokeOpacity="0.28"
              strokeWidth="0.75"
            />
            <path
              d="M26 13C30 15 32 20 29 24C26 27 22 26 21 22C20 18 22 14 26 13Z"
              fill="#38212B"
              fillOpacity="0.85"
              stroke="#C6A77B"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 220 220" fill="none" className="h-full w-full">
            <path
              d="M-4 -4C36 18 74 52 104 102"
              stroke="#C6A77B"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
            <path
              d="M24 14C54 12 82 22 106 38"
              stroke="#C6A77B"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
            <path
              d="M18 30C18 60 28 88 46 112"
              stroke="#C6A77B"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            <path
              d="M58 22C74 16 88 22 94 34C78 38 66 32 58 22Z"
              fill="#38212B"
              fillOpacity="0.45"
              stroke="#C6A77B"
              strokeOpacity="0.22"
              strokeWidth="0.6"
            />
            <path
              d="M78 62C92 56 106 62 112 74C96 78 84 72 78 62Z"
              fill="#38212B"
              fillOpacity="0.4"
              stroke="#C6A77B"
              strokeOpacity="0.2"
              strokeWidth="0.6"
            />
            <path
              d="M32 64C22 78 24 92 34 102C42 88 40 74 32 64Z"
              fill="#38212B"
              fillOpacity="0.4"
              stroke="#C6A77B"
              strokeOpacity="0.2"
              strokeWidth="0.6"
            />
            <circle cx="104" cy="102" r="2" fill="#C6A77B" fillOpacity="0.35" />
            <circle cx="106" cy="38" r="1.5" fill="#C6A77B" fillOpacity="0.3" />
          </svg>
        )}
      </motion.div>
    </div>
  )
}
