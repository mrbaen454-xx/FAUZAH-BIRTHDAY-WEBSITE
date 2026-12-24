import { motion } from 'framer-motion'
import { EDITORIAL_VIEWPORT, softReveal } from '../../lib/animations'
import type { MemoryItem } from '../../types/memory'
import { MemoryFrame } from './MemoryFrame'

interface OpeningFrameProps {
  memory: MemoryItem
  index: number
  onSelect: (index: number) => void
}

export function OpeningFrame({ memory, index, onSelect }: OpeningFrameProps) {
  return (
    <div className="editorial-container pb-20 sm:pb-28 lg:pb-36">
      <motion.div
        variants={softReveal}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
      >
        <MemoryFrame
          memory={memory}
          index={index}
          onSelect={onSelect}
          aspectClassName="aspect-[4/3] sm:aspect-[16/9]"
          priority
        />
      </motion.div>
    </div>
  )
}
