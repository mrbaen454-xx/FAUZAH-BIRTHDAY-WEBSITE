import { motion } from 'framer-motion'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { LuxuryCardFrame } from '../components/decorations/LuxuryCardFrame'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import { WishItem } from '../components/wishes/WishItem'
import { WISHES_CONTENT } from '../data/wishesContent'
import {
  EDITORIAL_VIEWPORT,
  cinematicTextReveal,
  softReveal,
  staggerContainer,
  staggerItem,
} from '../lib/animations'

const EDITORIAL_COLUMN_LAYOUTS = [
  'lg:col-span-7',
  'lg:col-span-7 lg:col-start-6',
  'lg:col-span-7 lg:col-start-2',
  'lg:col-span-7 lg:col-start-6',
] as const

export function WishesSection() {
  const [featuredWish, ...restWishes] = WISHES_CONTENT.wishes
  const collectionWishes = restWishes.slice(0, 4)
  const closingWish = restWishes[4]

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="relative overflow-hidden bg-background pt-18 pb-14 sm:py-20 lg:py-24"
    >
      <BotanicalDecoration glowPosition="center" />
      <ShimmerGlow tone="burgundy" position="top-left" />
      <ShimmerGlow tone="gold" position="bottom-right" />
      <OrnamentalFrame variant="minimal" />
      <FloralCorner position="top-right" variant="rose" />
      <FloralCorner position="bottom-left" variant="botanical" />
      <FloatingPetals density="subtle" />
      <Starlight density="subtle" />
      <GoldenParticles density="subtle" />

      <div className="editorial-container relative z-10">
        {/* Section Introduction */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div variants={staggerItem} className="lg:col-span-4">
            <p className="text-overline text-secondary">
              {WISHES_CONTENT.eyebrow}
            </p>
            <p className="text-caption mt-2">03 / Harapan</p>
          </motion.div>

          <div className="lg:col-span-8">
            <motion.h2
              id="wishes-heading"
              variants={cinematicTextReveal}
              className="text-display-lg text-foreground"
            >
              {WISHES_CONTENT.headingPrefix}{' '}
              <span className="italic text-secondary">
                {WISHES_CONTENT.headingAccent}
              </span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-body-lg editorial-reading mt-6 text-muted"
            >
              &ldquo;{WISHES_CONTENT.supportingText}&rdquo;
            </motion.p>
          </div>
        </motion.div>

        {/* A. Featured Wish (WISH 01) with Dark Burgundy accent & luxury frame */}
        {featuredWish && (
          <motion.article
            variants={softReveal}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="relative mt-10 overflow-hidden rounded-xs border border-secondary/50 bg-primary/70 p-7 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(198,167,123,0.2)] sm:mt-16 sm:p-12 lg:mt-20 lg:p-16"
          >
            <LuxuryCardFrame />
            <div className="relative z-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <span
                  aria-hidden="true"
                  className="block font-display text-5xl font-normal leading-none text-secondary/45 sm:text-7xl lg:text-8xl"
                >
                  {featuredWish.number}
                </span>
                <p className="text-overline mt-4 text-secondary">
                  HARAPAN {featuredWish.number} — {featuredWish.category}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-h1 text-foreground">
                  {featuredWish.title}
                </h3>
                <div
                  className="my-6 h-px w-10 bg-secondary/50"
                  aria-hidden="true"
                />
                <p className="text-body-lg editorial-reading text-foreground/90">
                  {featuredWish.message}
                </p>
              </div>
            </div>
          </motion.article>
        )}

        {/* B. Editorial Wish Collection (WISH 02 - WISH 05) */}
        <div className="mt-12 sm:mt-16">
          {collectionWishes.map((wish, idx) => (
            <WishItem
              key={wish.id}
              wish={wish}
              columnClassName={
                EDITORIAL_COLUMN_LAYOUTS[idx] ?? 'lg:col-span-7'
              }
            />
          ))}
        </div>

        {/* C. Personal Closing Wish (WISH 06) */}
        {closingWish && (
          <motion.article
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="relative mt-6 overflow-hidden rounded-xs border border-secondary/50 bg-primary px-6 py-12 text-center shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(198,167,123,0.2)] sm:px-12 sm:py-20 lg:px-20 lg:py-24"
          >
            <LuxuryCardFrame />
            <ShimmerGlow tone="gold" position="center" />

            <div className="relative z-10">
              <motion.p
                variants={staggerItem}
                className="text-overline text-secondary"
              >
                HARAPAN {closingWish.number} — {closingWish.category}
              </motion.p>

              <motion.h3
                variants={staggerItem}
                className="text-h1 mx-auto mt-5 max-w-xl text-foreground"
              >
                {closingWish.title}
              </motion.h3>

              <div className="my-7">
                <BotanicalDecoration showFloralDivider />
              </div>

              <motion.p
                variants={staggerItem}
                className="text-body-lg editorial-reading mx-auto text-foreground/90"
              >
                {closingWish.message}
              </motion.p>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  )
}
