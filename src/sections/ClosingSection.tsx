import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { ClosingMessage } from '../components/closing/ClosingMessage'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { FlowingSilk } from '../components/decorations/FlowingSilk'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { LuxuryCardFrame } from '../components/decorations/LuxuryCardFrame'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import { CLOSING_CONTENT } from '../data/closingContent'
import { MEMORIES_COLLECTION } from '../data/memories'
import {
  EDITORIAL_VIEWPORT,
  cinematicTextReveal,
  fadeUp,
  softReveal,
  staggerContainer,
  staggerItem,
} from '../lib/animations'

export function ClosingSection() {
  const [imageError, setImageError] = useState(false)
  const closingPhoto = MEMORIES_COLLECTION[5] ?? MEMORIES_COLLECTION[0]

  return (
    <section
      id="closing"
      aria-labelledby="closing-heading"
      className="relative overflow-hidden bg-background pt-18 sm:pt-20 lg:pt-24"
    >
      <BotanicalDecoration glowPosition="center" />
      <ShimmerGlow tone="gold" position="top-left" />
      <FlowingSilk />
      <OrnamentalFrame variant="minimal" />
      <FloralCorner position="top-right" variant="rose" />
      <FloatingPetals density="rich" className="z-20" />
      <Starlight density="medium" className="z-20" />
      <GoldenParticles density="medium" className="z-20" />

      {/* Part A: Emotional Transition */}
      <div className="editorial-container relative z-10 pb-10 sm:pb-16 lg:pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div variants={staggerItem} className="lg:col-span-4">
            <p className="text-overline text-secondary">
              {CLOSING_CONTENT.eyebrow}
            </p>
            <p className="text-caption mt-2">{CLOSING_CONTENT.sectionIndex}</p>
          </motion.div>

          <div className="lg:col-span-8">
            <motion.h2
              variants={staggerItem}
              className="text-display-lg text-foreground"
            >
              {CLOSING_CONTENT.transitionHeading}
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-body-lg editorial-reading mt-5 text-muted"
            >
              &ldquo;{CLOSING_CONTENT.supportingText}&rdquo;
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Part B & C: Main Closing Moment & Final Signature */}
      <div className="relative z-10 border-t border-secondary/25 bg-primary py-12 text-foreground sm:py-24 lg:py-28">
        <ShimmerGlow tone="gold" position="center" />
        <FloralCorner position="bottom-left" variant="rose" />
        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Cinematic Portrait */}
            {closingPhoto && (
              <motion.div
                variants={softReveal}
                initial="hidden"
                whileInView="visible"
                viewport={EDITORIAL_VIEWPORT}
                className="lg:col-span-5"
              >
                <figure className="mx-auto w-full max-w-[17rem] sm:max-w-md lg:max-w-none">
                  <div className="relative rounded-xs border border-secondary/55 bg-background/40 p-2.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(198,167,123,0.22)] sm:p-4">
                    <LuxuryCardFrame doubleBorder={false} />
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-secondary/40 bg-background/60">
                    {!imageError ? (
                      <img
                        src={closingPhoto.image}
                        alt={closingPhoto.alt}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageError(true)}
                        style={{
                          objectPosition:
                            closingPhoto.objectPosition ?? 'center center',
                        }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-between p-7 text-center text-foreground/85">
                        <div className="flex w-full items-center justify-between text-overline text-[0.6875rem] text-secondary/80">
                          <span>Bingkai {closingPhoto.frameNumber}</span>
                          <span>26 · XII · 2026</span>
                        </div>

                        <div className="flex flex-col items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/35 text-secondary">
                            <Camera
                              size={18}
                              strokeWidth={1.35}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-display text-xl italic">
                            {closingPhoto.caption}
                          </p>
                        </div>

                        <span className="text-overline text-[0.6875rem] text-muted">
                          Fauzah Lathifha
                        </span>
                      </div>
                    )}
                    </div>
                  </div>
                </figure>
              </motion.div>
            )}

            {/* Main Closing Heading, Message & Signature */}
            <div className="lg:col-span-7">
              <motion.h3
                id="closing-heading"
                variants={cinematicTextReveal}
                initial="hidden"
                whileInView="visible"
                viewport={EDITORIAL_VIEWPORT}
                className="text-display-lg text-foreground"
              >
                {CLOSING_CONTENT.mainHeadingPrefix}{' '}
                <span className="italic text-secondary">
                  {CLOSING_CONTENT.mainHeadingAccent}
                </span>
              </motion.h3>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={EDITORIAL_VIEWPORT}
                className="my-8 h-px w-12 bg-secondary/50"
                aria-hidden="true"
              />

              <ClosingMessage
                messages={CLOSING_CONTENT.messages}
                signatureIntro={CLOSING_CONTENT.signatureIntro}
                signatureName={CLOSING_CONTENT.signatureName}
              />
            </div>
          </div>

          {/* Minimalist Editorial End Detail */}
          <motion.footer
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="mt-16 pt-4 sm:mt-20"
          >
            <div className="mb-8">
              <BotanicalDecoration showFloralDivider />
            </div>
            <div className="flex flex-col items-start justify-between gap-2 border-t border-secondary/20 pt-7 sm:flex-row sm:items-center sm:pt-8">
              <span className="text-overline text-[0.65rem] text-secondary/85 sm:text-[0.6875rem]">
                {CLOSING_CONTENT.dateLabel}
              </span>
              <span className="text-overline text-[0.65rem] leading-relaxed text-foreground/80 sm:text-[0.6875rem]">
                {CLOSING_CONTENT.finalGreeting}
              </span>
            </div>
          </motion.footer>
        </div>
      </div>
    </section>
  )
}
