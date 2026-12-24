import { motion } from 'framer-motion'
import {
  EDITORIAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'
import type { MemoryItem } from '../../types/memory'
import { MemoryFrame } from './MemoryFrame'

interface EditorialPairProps {
  primary: MemoryItem
  secondary: MemoryItem
  primaryIndex: number
  secondaryIndex: number
  onSelect: (index: number) => void
}

export function EditorialPair({
  primary,
  secondary,
  primaryIndex,
  secondaryIndex,
  onSelect,
}: EditorialPairProps) {
  return (
    <div className="editorial-container pb-20 sm:pb-28 lg:pb-36">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
        className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-12"
      >
        <motion.div
          variants={staggerItem}
          className="md:col-span-7 lg:col-span-6"
        >
          <MemoryFrame
            memory={primary}
            index={primaryIndex}
            onSelect={onSelect}
            aspectClassName="aspect-[3/4]"
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="md:col-span-5 md:mt-24 lg:col-span-4 lg:col-start-9 lg:mt-36"
        >
          <MemoryFrame
            memory={secondary}
            index={secondaryIndex}
            onSelect={onSelect}
            aspectClassName="aspect-[3/4]"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
