import { motion } from 'framer-motion'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { FloralShadows } from '../components/decorations/FloralShadows'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { LuxuryCardFrame } from '../components/decorations/LuxuryCardFrame'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import {
  cinematicTextReveal,
  softReveal,
  staggerContainer,
  staggerItem,
} from '../lib/animations'

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      aria-labelledby="introduction-heading"
      className="relative flex min-h-full items-center overflow-hidden bg-background py-14 sm:py-20 lg:py-24"
    >
      <BotanicalDecoration glowPosition="bottom-left" />
      <ShimmerGlow tone="burgundy" position="center" />
      <ShimmerGlow tone="gold" position="bottom-right" />
      <FloralShadows />
      <OrnamentalFrame />
      <FloralCorner position="top-right" variant="botanical" />
      <FloralCorner position="bottom-left" variant="botanical" />
      <FloatingPetals density="subtle" />
      <Starlight density="subtle" />
      <GoldenParticles density="subtle" />

      <div className="editorial-container relative z-10">
        <motion.div
          variants={softReveal}
          initial="hidden"
          animate="visible"
          className="relative rounded-xs border border-secondary/25 bg-surface/75 px-6 py-10 shadow-editorial backdrop-blur-[2px] sm:px-12 sm:py-14 lg:px-16 lg:py-18"
        >
          <LuxuryCardFrame />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Editorial Seal & Chapter Info */}
            <motion.div
              variants={staggerItem}
              className="flex flex-col justify-between border-b border-secondary/15 pb-6 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-10 lg:pb-0"
            >
              <div>
                <p className="text-overline text-secondary">
                  SEBUAH CATATAN UNTUKMU
                </p>
                <p className="text-caption mt-2">01 / Pengantar</p>
              </div>

              <div className="mt-8 hidden items-center gap-4 lg:flex">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-secondary/40 bg-primary/50 font-display text-2xl italic text-secondary shadow-subtle">
                  FL
                </div>
                <div>
                  <p className="text-overline text-[0.6875rem] text-foreground/85">
                    Fauzah Lathifha
                  </p>
                  <p className="text-caption text-[0.75rem]">
                    26 · XII · 2026
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Dedication */}
            <div className="lg:col-span-8 lg:pl-2">
              <motion.h2
                id="introduction-heading"
                variants={cinematicTextReveal}
                className="text-h1 max-w-xl text-foreground"
              >
                Ada seseorang yang membuat
                <br />
                hari-hari biasa terasa istimewa.
              </motion.h2>

              <div className="my-7 max-w-[12rem]">
                <BotanicalDecoration showFloralDivider />
              </div>

              <motion.div
                variants={staggerItem}
                className="editorial-reading space-y-5 text-body-lg text-foreground/90"
              >
                <p>Dan kamu adalah salah satunya.</p>

                <p>
                  Hari ini sepenuhnya tentang merayakan dirimu. Bukan hanya
                  karena ini hari ulang tahunmu, tetapi karena kehadiranmu
                  membuat begitu banyak momen kecil terasa layak untuk selalu
                  dikenang.
                </p>
              </motion.div>

              <motion.p
                variants={staggerItem}
                className="mt-9 font-display text-2xl italic text-secondary sm:text-3xl"
              >
                Abang bersyukur hari ini menjadi milikmu.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
