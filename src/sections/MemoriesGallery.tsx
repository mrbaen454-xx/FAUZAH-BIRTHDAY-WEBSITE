import { useState } from 'react'
import { BotanicalDecoration } from '../components/decorations/BotanicalDecoration'
import { FilmTexture } from '../components/decorations/FilmTexture'
import { FloatingPetals } from '../components/decorations/FloatingPetals'
import { FloralCorner } from '../components/decorations/FloralCorner'
import { GoldenParticles } from '../components/decorations/GoldenParticles'
import { OrnamentalFrame } from '../components/decorations/OrnamentalFrame'
import { ShimmerGlow } from '../components/decorations/ShimmerGlow'
import { Starlight } from '../components/decorations/Starlight'
import { CinematicSpread } from '../components/memories/CinematicSpread'
import { EditorialPair } from '../components/memories/EditorialPair'
import { MemoriesClosing } from '../components/memories/MemoriesClosing'
import { MemoriesIntro } from '../components/memories/MemoriesIntro'
import { MemoryLightbox } from '../components/memories/MemoryLightbox'
import { OpeningFrame } from '../components/memories/OpeningFrame'
import { QuietFrame } from '../components/memories/QuietFrame'
import { MEMORIES_COLLECTION } from '../data/memories'

export function MemoriesGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const [frame01, frame02, frame03, frame04, frame05, frame06] =
    MEMORIES_COLLECTION

  if (!frame01 || !frame02 || !frame03 || !frame04 || !frame05 || !frame06) {
    return null
  }

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="relative overflow-hidden"
    >
      <FilmTexture withLightLeak />
      <ShimmerGlow tone="gold" position="top-left" />
      <ShimmerGlow tone="burgundy" position="bottom-right" />
      <OrnamentalFrame variant="minimal" />
      <FloralCorner position="top-right" variant="botanical" />
      <FloralCorner position="bottom-left" variant="botanical" />
      <FloatingPetals density="subtle" />
      <Starlight density="subtle" />
      <GoldenParticles density="subtle" />

      <div className="relative z-10">
        <MemoriesIntro />
        <OpeningFrame memory={frame01} index={0} onSelect={setSelectedIndex} />
        <div className="editorial-container pb-12 sm:pb-16">
          <BotanicalDecoration showFloralDivider />
        </div>
        <EditorialPair
          primary={frame02}
          secondary={frame03}
          primaryIndex={1}
          secondaryIndex={2}
          onSelect={setSelectedIndex}
        />
        <QuietFrame memory={frame04} index={3} onSelect={setSelectedIndex} />
        <div className="editorial-container pb-12 sm:pb-16">
          <BotanicalDecoration showFloralDivider />
        </div>
        <CinematicSpread
          lead={frame05}
          closing={frame06}
          leadIndex={4}
          closingIndex={5}
          onSelect={setSelectedIndex}
        />
        <MemoriesClosing />
      </div>

      <MemoryLightbox
        memories={MEMORIES_COLLECTION}
        selectedIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChangeIndex={setSelectedIndex}
      />
    </section>
  )
}
