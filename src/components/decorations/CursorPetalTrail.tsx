import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TrailParticle {
  id: number
  x: number
  y: number
  size: number
  rotation: number
}

const MAX_PARTICLES = 10

export function CursorPetalTrail() {
  const shouldReduceMotion = useReducedMotion()
  const [isDesktopPointer, setIsDesktopPointer] = useState(false)
  const [particles, setParticles] = useState<TrailParticle[]>([])
  const idRef = useRef(0)
  const lastSpawnRef = useRef(0)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const updatePointer = () => setIsDesktopPointer(media.matches)
    updatePointer()

    media.addEventListener('change', updatePointer)
    return () => media.removeEventListener('change', updatePointer)
  }, [])

  useEffect(() => {
    if (!isDesktopPointer || shouldReduceMotion) return

    const handleMouseMove = (event: MouseEvent) => {
      const now = performance.now()
      if (now - lastSpawnRef.current < 75) return
      lastSpawnRef.current = now

      const nextId = ++idRef.current
      const particle: TrailParticle = {
        id: nextId,
        x: event.clientX,
        y: event.clientY,
        size: 5 + (nextId % 4),
        rotation: (nextId * 37) % 360,
      }

      setParticles((prev) => [...prev.slice(-(MAX_PARTICLES - 1)), particle])

      window.setTimeout(() => {
        setParticles((prev) => prev.filter((item) => item.id !== nextId))
      }, 750)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isDesktopPointer, shouldReduceMotion])

  if (!isDesktopPointer || shouldReduceMotion || particles.length === 0) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size * 1.3,
            transform: `translate(-50%, -50%) rotate(${particle.rotation}deg)`,
          }}
          className="absolute animate-[fadeTrail_750ms_ease-out_forwards] rounded-full bg-secondary/80 shadow-[0_0_12px_rgba(198,167,123,0.65)]"
        />
      ))}
    </div>
  )
}
