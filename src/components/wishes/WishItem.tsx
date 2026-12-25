import { motion } from 'framer-motion'
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'
import type { WishEntry } from '../../types/wish'

interface WishItemProps {
  wish: WishEntry
  columnClassName: string
}

export function WishItem({ wish, columnClassName }: WishItemProps) {
  return (
    <article className="relative py-10 sm:py-16 lg:py-20">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={EDITORIAL_VIEWPORT}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: 'left center' }}
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-secondary/75 via-secondary/35 to-transparent"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
      >
        <div className={columnClassName}>
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1 sm:gap-x-5"
          >
            <span
              aria-hidden="true"
              className="font-display text-4xl font-normal leading-none text-secondary/45 sm:text-5xl lg:text-6xl"
            >
              {wish.number}
            </span>
            <p className="text-overline text-secondary">
              HARAPAN {wish.number} — {wish.category}
            </p>
          </motion.div>

          <motion.h3
            variants={staggerItem}
            className="text-h2 mt-4 text-foreground sm:mt-5"
          >
            {wish.title}
          </motion.h3>

          <motion.p
            variants={staggerItem}
            className="text-body-lg editorial-reading mt-3.5 text-foreground/85 sm:mt-4"
          >
            {wish.message}
          </motion.p>
        </div>
      </motion.div>
    </article>
  )
}
