import { motion } from 'framer-motion'
import { EDITORIAL_VIEWPORT, fadeUp } from '../../lib/animations'

export function MemoriesClosing() {
  return (
    <div className="border-y border-secondary/20 bg-primary py-16 text-foreground sm:py-24 lg:py-28">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={EDITORIAL_VIEWPORT}
        className="editorial-container"
      >
        <div className="max-w-2xl">
          <p className="font-display text-3xl italic leading-snug text-foreground sm:text-4xl lg:text-[2.75rem]">
            &ldquo;Dari semua momen yang ada, inilah yang paling ingin
            kusimpan.&rdquo;
          </p>

          <div className="mt-8 flex items-center gap-4">
            <span
              className="h-px w-10 bg-secondary/60"
              aria-hidden="true"
            />
            <span className="text-overline text-[0.6875rem] text-secondary">
              AKHIR KOLEKSI · 26 DESEMBER 2026
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
