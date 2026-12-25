import { motion, useReducedMotion } from 'framer-motion'

type Density = 'subtle' | 'medium' | 'rich'

interface FloatingPetalsProps {
  density?: Density
  className?: string
}

interface PetalConfig {
  id: string
  left: string
  size: number
  duration: number
  delay: number
  driftX: number
  rotateStart: number
  rotateEnd: number
  opacity: number
  fill: string
}

const PETAL_CONFIGS: readonly PetalConfig[] = [
  {
    id: 'p1',
    left: '8%',
    size: 20,
    duration: 17,
    delay: 0,
    driftX: 32,
    rotateStart: -15,
    rotateEnd: 42,
    opacity: 0.72,
    fill: '#742535',
  },
  {
    id: 'p2',
    left: '22%',
    size: 16,
    duration: 21,
    delay: 3.2,
    driftX: -24,
    rotateStart: 20,
    rotateEnd: -34,
    opacity: 0.62,
    fill: '#5B1B28',
  },
  {
    id: 'p3',
    left: '38%',
    size: 22,
    duration: 19,
    delay: 1.5,
    driftX: 36,
    rotateStart: 5,
    rotateEnd: 60,
    opacity: 0.68,
    fill: '#6B2130',
  },
  {
    id: 'p4',
    left: '56%',
    size: 17,
    duration: 23,
    delay: 4.8,
    driftX: -30,
    rotateStart: -30,
    rotateEnd: 22,
    opacity: 0.58,
    fill: '#7A2838',
  },
  {
    id: 'p5',
    left: '74%',
    size: 21,
    duration: 18,
    delay: 2.1,
    driftX: 28,
    rotateStart: 12,
    rotateEnd: -38,
    opacity: 0.7,
    fill: '#5B1B28',
  },
  {
    id: 'p6',
    left: '88%',
    size: 18,
    duration: 22,
    delay: 3.9,
    driftX: -28,
    rotateStart: -18,
    rotateEnd: 32,
    opacity: 0.64,
    fill: '#6B2130',
  },
  {
    id: 'p7',
    left: '15%',
    size: 17,
    duration: 20,
    delay: 6.5,
    driftX: 22,
    rotateStart: 25,
    rotateEnd: -18,
    opacity: 0.6,
    fill: '#742535',
  },
  {
    id: 'p8',
    left: '47%',
    size: 19,
    duration: 24,
    delay: 5.8,
    driftX: -20,
    rotateStart: -10,
    rotateEnd: 44,
    opacity: 0.66,
    fill: '#6B2130',
  },
  {
    id: 'p9',
    left: '65%',
    size: 16,
    duration: 19,
    delay: 7.9,
    driftX: 28,
    rotateStart: 18,
    rotateEnd: -28,
    opacity: 0.58,
    fill: '#7A2838',
  },
  {
    id: 'p10',
    left: '93%',
    size: 20,
    duration: 21,
    delay: 0.9,
    driftX: -26,
    rotateStart: -22,
    rotateEnd: 34,
    opacity: 0.68,
    fill: '#5B1B28',
  },
]

const DENSITY_COUNT: Record<Density, number> = {
  subtle: 5,
  medium: 8,
  rich: 10,
}

export function FloatingPetals({
  density = 'medium',
  className = '',
}: FloatingPetalsProps) {
  const shouldReduceMotion = useReducedMotion()
  const petals = PETAL_CONFIGS.slice(0, DENSITY_COUNT[density])

  if (shouldReduceMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {petals.map((petal, index) => (
        <motion.div
          key={petal.id}
          initial={{
            y: '-8%',
            x: 0,
            rotate: petal.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: ['-8%', '108%'],
            x: [0, petal.driftX, -petal.driftX * 0.5, petal.driftX * 0.4],
            rotate: [petal.rotateStart, petal.rotateEnd],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.25,
          }}
          className={`absolute top-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.55)] will-change-transform ${index >= 4 ? 'hidden sm:block' : ''}`}
        >
          <svg viewBox="0 0 24 30" fill="none" className="h-full w-full">
            <path
              d="M12 1C17.5 4.2 22.5 10.5 22 17.5C21.5 23.8 16.8 28.5 12 29C7.2 28.5 2.5 23.8 2 17.5C1.5 10.5 6.5 4.2 12 1Z"
              fill={petal.fill}
              stroke="#C6A77B"
              strokeOpacity="0.45"
              strokeWidth="0.6"
            />
            <path
              d="M12 3C14 8 15 15 12 27"
              stroke="#C6A77B"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
