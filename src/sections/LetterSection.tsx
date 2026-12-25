import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FilmTexture } from '../components/decorations/FilmTexture'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { LuxuryCardFrame } from '../components/decorations/LuxuryCardFrame'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import { InteractiveEnvelope } from '../components/letter/InteractiveEnvelope'
import { BIRTHDAY_LETTER } from '../data/letter'
import {
  cinematicTextReveal,
  fadeUp,
  softReveal,
  staggerContainer,
  staggerItem,
} from '../lib/animations'

const PARAGRAPH_VIEWPORT = {
  once: true,
  amount: 0.1,
} as const

export function LetterSection() {
  const [isLetterOpen, setIsLetterOpen] = useState(false)

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative min-h-full overflow-hidden bg-background pt-18 pb-14 sm:py-20 lg:py-24"
    >
      <BotanicalDecoration glowPosition="center" />
      <ShimmerGlow tone="burgundy" position="top-left" />
      <ShimmerGlow tone="gold" position="bottom-right" />
      <OrnamentalFrame variant="minimal" />
      <FloralCorner position="top-right" variant="botanical" />
      <FloralCorner position="bottom-left" variant="botanical" />
      <FloatingPetals density="subtle" />
      <Starlight density="subtle" />
      <GoldenParticles density="subtle" />

      <div className="editorial-container relative z-10">
        {/* Part A: Section Introduction */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div variants={staggerItem} className="lg:col-span-4">
            <p className="text-overline text-secondary">
              {BIRTHDAY_LETTER.eyebrow}
            </p>
            <p className="text-caption mt-2">02 / Surat</p>
          </motion.div>

          <div className="lg:col-span-8">
            <motion.h2
              id="letter-heading"
              variants={cinematicTextReveal}
              className="text-display-lg text-foreground"
            >
              Surat Dari{' '}
              <span className="italic text-secondary">Hati Abang</span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-body-lg editorial-reading mt-6 text-muted"
            >
              &ldquo;{BIRTHDAY_LETTER.supportingText}&rdquo;
            </motion.p>
          </div>
        </motion.div>

        {/* Interactive Envelope -> Luxury Stationery Letter */}
        <AnimatePresence mode="wait">
          {!isLetterOpen ? (
            <InteractiveEnvelope
              key="envelope"
              recipientLine={BIRTHDAY_LETTER.recipientLine}
              dateLabel={BIRTHDAY_LETTER.dateLabel}
              onOpened={() => setIsLetterOpen(true)}
            />
          ) : (
            <motion.article
              key="letter-sheet"
              variants={softReveal}
              initial="hidden"
              animate="visible"
              aria-label="Surat ulang tahun pribadi dari Abang untuk Fauzah Lathifha"
              className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-xs border border-secondary/45 bg-surface px-6 py-10 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(198,167,123,0.18)] sm:mt-16 sm:px-14 sm:py-16 lg:mt-20 lg:px-20 lg:py-20"
            >
              <FilmTexture />
              <LuxuryCardFrame />

              {/* Letter Opening Header */}
              <header className="relative z-10 mx-auto max-w-[38rem]">
                <div className="mb-4">
                  <BotanicalDecoration showFloralDivider />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
                  <p className="text-overline text-secondary">
                    {BIRTHDAY_LETTER.recipientLine}
                  </p>
                  <span className="text-overline text-[0.6875rem] text-muted">
                    {BIRTHDAY_LETTER.dateLabel}
                  </span>
                </div>
                <div className="editorial-divider" />
              </header>

              {/* Letter Body */}
              <div className="relative z-10 mx-auto mt-8 max-w-[38rem] space-y-5 sm:mt-12 sm:space-y-7">
                {BIRTHDAY_LETTER.paragraphs.map((paragraph) => {
                  if (paragraph.emphasis === 'lead') {
                    return (
                      <motion.p
                        key={paragraph.id}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={PARAGRAPH_VIEWPORT}
                        className="pt-3 font-display text-[1.25rem] font-semibold leading-[1.58] text-pretty text-foreground first:pt-0 sm:pt-4 sm:text-[1.5rem] sm:leading-[1.6]"
                      >
                        {paragraph.text}
                      </motion.p>
                    )
                  }

                  if (paragraph.emphasis === 'greeting') {
                    return (
                      <motion.p
                        key={paragraph.id}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={PARAGRAPH_VIEWPORT}
                        className="font-display text-[1.375rem] italic leading-[1.6] text-secondary sm:text-[1.6875rem]"
                      >
                        {paragraph.text}
                      </motion.p>
                    )
                  }

                  return (
                    <motion.p
                      key={paragraph.id}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={PARAGRAPH_VIEWPORT}
                      className="font-display text-[1.125rem] font-normal leading-[1.78] text-pretty text-foreground/90 sm:text-[1.375rem] sm:leading-[1.82]"
                    >
                      {paragraph.text}
                    </motion.p>
                  )
                })}
              </div>

              {/* Letter Signature */}
              <motion.footer
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={PARAGRAPH_VIEWPORT}
                className="relative z-10 mx-auto mt-14 max-w-[38rem] border-t border-border pt-10 sm:mt-16"
              >
                <p className="font-display text-[1.3125rem] font-semibold text-foreground sm:text-[1.4375rem]">
                  {BIRTHDAY_LETTER.closingPhrase}
                </p>
                <p className="mt-2 font-display text-3xl italic text-secondary sm:text-4xl">
                  {BIRTHDAY_LETTER.signature}
                </p>
              </motion.footer>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
