import { motion } from 'framer-motion'
import { ArrowRight, Camera } from 'lucide-react'
import fotoFauzah from '../assets/Foto-fauzah.jpg'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { FlowingSilk } from '../components/decorations/FlowingSilk'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { LuxuryCardFrame } from '../components/decorations/LuxuryCardFrame'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import {
  EDITORIAL_DURATION,
  EDITORIAL_EASE,
  cinematicTextReveal,
  fadeIn,
  softReveal,
  staggerContainer,
  staggerItem,
} from '../lib/animations'

const HERO_IMAGE_SRC: string | null = fotoFauzah

interface HeroSectionProps {
  imageSrc?: string | null
  onBeginStory?: () => void
}

export function HeroSection({
  imageSrc = HERO_IMAGE_SRC,
  onBeginStory,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-full flex-col justify-between overflow-hidden bg-background pt-5 pb-6 sm:pt-8 sm:pb-8 lg:py-10"
    >
      <BotanicalDecoration glowPosition="top-right" />
      <ShimmerGlow tone="gold" position="top-left" />
      <ShimmerGlow tone="burgundy" position="bottom-right" />
      <FlowingSilk />
      <OrnamentalFrame />
      <FloralCorner position="top-right" variant="rose" />
      <FloralCorner position="bottom-left" variant="botanical" />
      <FloatingPetals density="medium" />
      <Starlight density="medium" />
      <GoldenParticles density="medium" />

      {/* Quiet stationery masthead */}
      <motion.header
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="editorial-container relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pb-6 pr-16 sm:pb-8 sm:pr-48"
      >
        <span className="text-overline whitespace-nowrap text-foreground/85">
          Fauzah Lathifha
        </span>
        <span className="text-overline whitespace-nowrap text-secondary">
          Edisi · 26.12.26
        </span>
      </motion.header>

      {/* Main asymmetric editorial composition */}
      <div className="editorial-container relative z-10 my-auto grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.p
            variants={staggerItem}
            className="text-overline text-secondary"
          >
            HAPPY BIRTHDAY · 26 DESEMBER 2026
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={cinematicTextReveal}
            className="text-display-xl mt-4 text-foreground"
          >
            A Day Made
            <br />
            <span className="italic text-secondary">Just For You.</span>
          </motion.h1>

          <motion.div
            variants={staggerItem}
            className="mt-6 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-secondary/60" aria-hidden="true" />
            <p className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
              Fauzah Lathifha
            </p>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="text-body-lg editorial-reading mt-4 text-muted sm:mt-5"
          >
            Hari ini adalah pengingat kecil betapa istimewanya dirimu. Sebuah
            hari untuk merayakanmu, kebaikan hatimu, dan segala hal indah yang
            menjadikanmu dirimu.
          </motion.p>

          <motion.div variants={staggerItem} className="mt-7 sm:mt-8">
            <motion.button
              type="button"
              onClick={onBeginStory}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{
                duration: EDITORIAL_DURATION.fast,
                ease: EDITORIAL_EASE,
              }}
              className="group inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-3 rounded-xs border border-secondary/45 bg-primary px-6 py-3 text-sm font-medium tracking-wide text-foreground shadow-subtle transition-colors duration-300 hover:border-secondary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:px-7 sm:py-3.5"
            >
              <span>Mulai Cerita</span>
              <ArrowRight
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
                className="text-secondary transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Visual frame — double-matted luxury portrait frame */}
        <motion.div
          variants={softReveal}
          initial="hidden"
          animate="visible"
          className="relative lg:col-span-5"
        >
          <ShimmerGlow tone="gold" position="center" />
          <figure className="relative z-10 mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-none">
            <div className="relative rounded-xs border border-secondary/55 bg-surface p-3.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(198,167,123,0.22)] sm:p-5">
              <LuxuryCardFrame doubleBorder={false} />
              {imageSrc ? (
                <div className="relative flex w-full items-center justify-center overflow-hidden border border-secondary/45 bg-background/70">
                  <img
                    src={imageSrc}
                    alt="Fauzah Lathifha"
                    className="block h-auto max-h-[60vh] w-full object-contain sm:max-h-[68vh]"
                  />
                </div>
              ) : (
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-border/80 bg-background/70">
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center sm:p-8">
                    <div className="flex w-full items-center justify-between text-overline">
                      <span>No. 01</span>
                      <span className="text-secondary">26 · XII · 2026</span>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-secondary/35 bg-surface text-secondary">
                        <Camera size={20} strokeWidth={1.35} aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-display text-xl italic text-foreground/90">
                          Bingkai Potret
                        </p>
                        <p className="text-caption max-w-[16rem]">
                          Ruang tenang yang disiapkan untuk sebuah foto
                          berharga.
                        </p>
                      </div>
                    </div>

                    <div className="w-full border-t border-border/70 pt-3">
                      <span className="text-overline text-[0.6875rem] text-muted">
                        Fauzah Lathifha
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <figcaption className="text-caption mt-2.5 flex items-center justify-between px-1">
              <span>26 Desember 2026</span>
              <span className="text-secondary/80">Bab I</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Bottom editorial cue */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="editorial-container relative z-10 pt-7 sm:pt-8"
      >
        <div className="editorial-divider mb-4" />
        <p className="text-overline text-[0.65rem] leading-relaxed text-muted sm:text-[0.6875rem]">
          Kisah Cinta Sinematik · Buka halaman berikutnya untuk memulai
        </p>
      </motion.div>
    </section>
  )
}
