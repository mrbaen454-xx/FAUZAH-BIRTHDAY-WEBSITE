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
    size: 18,
    duration: 18,
    delay: 0,
    driftX: 28,
    rotateStart: -15,
    rotateEnd: 35,
    opacity: 0.34,
    fill: '#5E232E',
  },
  {
    id: 'p2',
    left: '22%',
    size: 14,
    duration: 22,
    delay: 3.5,
    driftX: -22,
    rotateStart: 20,
    rotateEnd: -28,
    opacity: 0.26,
    fill: '#38212B',
  },
  {
    id: 'p3',
    left: '38%',
    size: 20,
    duration: 20,
    delay: 1.8,
    driftX: 34,
    rotateStart: 5,
    rotateEnd: 55,
    opacity: 0.3,
    fill: '#4A1B24',
  },
  {
    id: 'p4',
    left: '56%',
    size: 15,
    duration: 24,
    delay: 5.2,
    driftX: -30,
    rotateStart: -30,
    rotateEnd: 18,
    opacity: 0.24,
    fill: '#5E232E',
  },
  {
    id: 'p5',
    left: '74%',
    size: 19,
    duration: 19,
    delay: 2.4,
    driftX: 24,
    rotateStart: 12,
    rotateEnd: -34,
    opacity: 0.32,
    fill: '#38212B',
  },
  {
    id: 'p6',
    left: '88%',
    size: 16,
    duration: 23,
    delay: 4.1,
    driftX: -26,
    rotateStart: -18,
    rotateEnd: 28,
    opacity: 0.28,
    fill: '#4A1B24',
  },
  {
    id: 'p7',
    left: '15%',
    size: 15,
    duration: 21,
    delay: 7.0,
    driftX: 20,
    rotateStart: 25,
    rotateEnd: -15,
    opacity: 0.25,
    fill: '#5E232E',
  },
  {
    id: 'p8',
    left: '47%',
    size: 17,
    duration: 25,
    delay: 6.2,
    driftX: -18,
    rotateStart: -10,
    rotateEnd: 40,
    opacity: 0.29,
    fill: '#4A1B24',
  },
  {
    id: 'p9',
    left: '65%',
    size: 14,
    duration: 20,
    delay: 8.5,
    driftX: 26,
    rotateStart: 18,
    rotateEnd: -25,
    opacity: 0.24,
    fill: '#5E232E',
  },
  {
    id: 'p10',
    left: '93%',
    size: 18,
    duration: 22,
    delay: 1.1,
    driftX: -24,
    rotateStart: -22,
    rotateEnd: 30,
    opacity: 0.3,
    fill: '#38212B',
  },
]

const DENSITY_COUNT: Record<Density, number> = {
  subtle: 4,
  medium: 7,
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
          className={`absolute top-0 will-change-transform ${index >= 4 ? 'hidden sm:block' : ''}`}
        >
          <svg
            viewBox="0 0 24 30"
            fill="none"
            className="h-full w-full"
          >
            <path
              d="M12 1C17.5 4.2 22.5 10.5 22 17.5C21.5 23.8 16.8 28.5 12 29C7.2 28.5 2.5 23.8 2 17.5C1.5 10.5 6.5 4.2 12 1Z"
              fill={petal.fill}
            />
            <path
              d="M12 3C14 8 15 15 12 27"
              stroke="#C6A77B"
              strokeOpacity="0.18"
              strokeWidth="0.6"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
