import { motion } from 'framer-motion'
import {
  EDITORIAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'
import type { MemoryItem } from '../../types/memory'
import { MemoryFrame } from './MemoryFrame'

interface CinematicSpreadProps {
  lead: MemoryItem
  closing: MemoryItem
  leadIndex: number
  closingIndex: number
  onSelect: (index: number) => void
}

export function CinematicSpread({
  lead,
  closing,
  leadIndex,
  closingIndex,
  onSelect,
}: CinematicSpreadProps) {
  return (
    <div className="editorial-container pb-24 sm:pb-32 lg:pb-40">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
        className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-0"
      >
        <motion.div
          variants={staggerItem}
          className="md:col-span-7 lg:col-span-7"
        >
          <MemoryFrame
            memory={lead}
            index={leadIndex}
            onSelect={onSelect}
            aspectClassName="aspect-[4/5]"
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="relative z-10 md:col-span-6 md:-ml-12 md:mt-28 lg:col-span-5 lg:-ml-14 lg:mt-36"
        >
          <div className="md:bg-background md:p-3 lg:p-4">
            <MemoryFrame
              memory={closing}
              index={closingIndex}
              onSelect={onSelect}
              aspectClassName="aspect-[3/4]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
