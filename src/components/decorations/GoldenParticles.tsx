import { motion, useReducedMotion } from 'framer-motion'

type Density = 'subtle' | 'medium' | 'rich'

interface GoldenParticlesProps {
  density?: Density
  className?: string
}

interface ParticleConfig {
  id: string
  left: string
  top: string
  size: number
  duration: number
  delay: number
  maxOpacity: number
}

const PARTICLE_CONFIGS: readonly ParticleConfig[] = [
  { id: 'g1', left: '12%', top: '18%', size: 3, duration: 5.5, delay: 0.2, maxOpacity: 0.45 },
  { id: 'g2', left: '28%', top: '64%', size: 2.5, duration: 6.2, delay: 1.4, maxOpacity: 0.35 },
  { id: 'g3', left: '44%', top: '26%', size: 3.5, duration: 5.8, delay: 0.8, maxOpacity: 0.5 },
  { id: 'g4', left: '62%', top: '72%', size: 2, duration: 7.0, delay: 2.1, maxOpacity: 0.4 },
  { id: 'g5', left: '78%', top: '22%', size: 3, duration: 6.4, delay: 1.0, maxOpacity: 0.45 },
  { id: 'g6', left: '88%', top: '54%', size: 2.5, duration: 5.2, delay: 2.8, maxOpacity: 0.35 },
  { id: 'g7', left: '18%', top: '82%', size: 2.5, duration: 6.8, delay: 1.7, maxOpacity: 0.38 },
  { id: 'g8', left: '52%', top: '48%', size: 2, duration: 7.4, delay: 3.1, maxOpacity: 0.32 },
  { id: 'g9', left: '70%', top: '38%', size: 3, duration: 6.0, delay: 0.5, maxOpacity: 0.42 },
  { id: 'g10', left: '34%', top: '14%', size: 2.5, duration: 6.6, delay: 2.4, maxOpacity: 0.36 },
  { id: 'g11', left: '83%', top: '80%', size: 3, duration: 5.9, delay: 1.2, maxOpacity: 0.4 },
  { id: 'g12', left: '6%', top: '45%', size: 2.5, duration: 7.1, delay: 3.5, maxOpacity: 0.34 },
]

const DENSITY_COUNT: Record<Density, number> = {
  subtle: 6,
  medium: 9,
  rich: 12,
}

export function GoldenParticles({
  density = 'medium',
  className = '',
}: GoldenParticlesProps) {
  const shouldReduceMotion = useReducedMotion()
  const particles = PARTICLE_CONFIGS.slice(0, DENSITY_COUNT[density])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {particles.map((particle, index) =>
        shouldReduceMotion ? (
          <span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              opacity: particle.maxOpacity * 0.6,
            }}
            className={`absolute rounded-full bg-secondary shadow-[0_0_8px_rgba(198,167,123,0.45)] ${index >= 5 ? 'hidden sm:block' : ''}`}
          />
        ) : (
          <motion.span
            key={particle.id}
            initial={{ opacity: 0.1, y: 0 }}
            animate={{
              opacity: [0.1, particle.maxOpacity, 0.15, particle.maxOpacity * 0.85, 0.1],
              y: [0, -14, -6, -18, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            className={`absolute rounded-full bg-secondary shadow-[0_0_10px_rgba(198,167,123,0.5)] will-change-transform ${index >= 5 ? 'hidden sm:block' : ''}`}
          />
        ),
      )}
    </div>
  )
}
