import { motion } from 'framer-motion'
import {
  EDITORIAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'
import type { MemoryItem } from '../../types/memory'
import { MemoryFrame } from './MemoryFrame'

interface QuietFrameProps {
  memory: MemoryItem
  index: number
  onSelect: (index: number) => void
}

export function QuietFrame({ memory, index, onSelect }: QuietFrameProps) {
  return (
    <div className="editorial-container pb-14 sm:pb-24 lg:pb-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
        className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12"
      >
        <motion.div
          variants={staggerItem}
          className="md:col-span-7 lg:col-span-6 lg:col-start-2"
        >
          <MemoryFrame
            memory={memory}
            index={index}
            onSelect={onSelect}
            aspectClassName="aspect-[3/4]"
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="md:col-span-5 lg:col-span-4 lg:col-start-9"
        >
          <span
            className="mb-5 block h-px w-10 bg-secondary/60 sm:mb-6"
            aria-hidden="true"
          />
          <p className="font-display text-2xl italic leading-snug text-balance text-foreground sm:text-3xl">
            Beberapa momen tak membutuhkan banyak kata.
          </p>
          <p className="text-overline mt-4 text-[0.6875rem] text-secondary/85 sm:mt-5">
            Bingkai {memory.frameNumber} · Jeda Hening
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
