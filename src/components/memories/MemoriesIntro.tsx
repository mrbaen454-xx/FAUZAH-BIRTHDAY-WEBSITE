import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animations'

export function MemoriesIntro() {
  return (
    <div className="editorial-container pt-18 pb-10 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
      >
        <div className="lg:col-span-7">
          <motion.p variants={staggerItem} className="text-overline text-secondary">
            KOLEKSI TENTANG KITA
          </motion.p>

          <motion.h2
            id="memories-heading"
            variants={staggerItem}
            className="text-display-lg mt-4 text-foreground"
          >
            Seni Tentang <span className="italic text-secondary">Kita.</span>
          </motion.h2>
        </div>

        <motion.div variants={staggerItem} className="lg:col-span-5">
          <p className="text-body-lg editorial-reading text-muted">
            Enam bingkai yang terabadikan dalam satu suasana yang indah.
            Beragam ekspresi, detail-detail kecil, dan kumpulan momen yang akan
            selalu ingin Abang simpan.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-8 bg-secondary/50" aria-hidden="true" />
            <span className="text-overline text-[0.6875rem] text-secondary/90">
              KISAH VISUAL · 06 BINGKAI
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
