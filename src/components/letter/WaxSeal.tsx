import { motion } from 'framer-motion'
import { EDITORIAL_DURATION, EDITORIAL_EASE } from '../../lib/animations'

interface WaxSealProps {
  isBreaking?: boolean
  className?: string
}

export function WaxSeal({ isBreaking = false, className = '' }: WaxSealProps) {
  return (
    <motion.div
      animate={
        isBreaking
          ? { scale: 1.18, opacity: 0, rotate: -10 }
          : { scale: 1, opacity: 1, rotate: 0 }
      }
      transition={{ duration: EDITORIAL_DURATION.base, ease: EDITORIAL_EASE }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 88 88"
        fill="none"
        className="h-20 w-20 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] sm:h-24 sm:w-24"
      >
        <defs>
          <radialGradient id="wax-crimson" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#8C2A3B" />
            <stop offset="55%" stopColor="#5E1926" />
            <stop offset="100%" stopColor="#3B0D16" />
          </radialGradient>
        </defs>

        {/* Irregular organic wax outer edge */}
        <path
          d="M44 4C53 4 60 8 68 12C76 16 83 25 83 36C83 45 85 52 80 62C75 72 67 79 56 82C46 85 37 84 26 79C16 74 8 66 6 54C4 43 4 33 10 22C16 12 29 4 44 4Z"
          fill="url(#wax-crimson)"
          stroke="#2A0810"
          strokeWidth="1.2"
        />

        {/* Embossed inner ring */}
        <circle
          cx="44"
          cy="44"
          r="27"
          stroke="#C6A77B"
          strokeOpacity="0.35"
          strokeWidth="1"
          fill="#4E131E"
          fillOpacity="0.65"
        />
        <circle
          cx="44"
          cy="44"
          r="23"
          stroke="#2D0810"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        {/* Monogram F */}
        <text
          x="44"
          y="53"
          textAnchor="middle"
          fill="#C6A77B"
          fillOpacity="0.88"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="28"
          fontStyle="italic"
          fontWeight="400"
        >
          F
        </text>
      </svg>
    </motion.div>
  )
}
