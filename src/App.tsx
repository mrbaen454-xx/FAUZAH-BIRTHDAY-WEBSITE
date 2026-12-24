import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion'
import { MusicPlayer } from './components/audio/MusicPlayer'
import { CursorPetalTrail } from './components/decorations/CursorPetalTrail'
import { PageNavigation } from './components/navigation/PageNavigation'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import {
  EDITORIAL_DURATION,
  pageFadeReducedVariants,
  pageSlideVariants,
} from './lib/animations'
import { ClosingSection } from './sections/ClosingSection'
import { HeroSection } from './sections/HeroSection'
import { IntroductionSection } from './sections/IntroductionSection'
import { LetterSection } from './sections/LetterSection'
import { MemoriesGallery } from './sections/MemoriesGallery'
import { WishesSection } from './sections/WishesSection'

const STORY_PAGES = [
  { id: 'opening', label: 'Pembuka' },
  { id: 'introduction', label: 'Pengantar' },
  { id: 'memories', label: 'Kenangan' },
  { id: 'letter', label: 'Surat' },
  { id: 'wishes', label: 'Harapan' },
  { id: 'closing', label: 'Penutup' },
] as const

function App() {
  const [[currentIndex, direction], setPageState] = useState<[number, number]>([
    0, 1,
  ])
  const [isTransitioning, setIsTransitioning] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const backgroundMusic = useBackgroundMusic(
    '/audio/birthday-instrumental.mp3',
  )

  const navigateTo = useCallback(
    (nextIndex: number) => {
      if (isTransitioning) return
      if (nextIndex < 0 || nextIndex >= STORY_PAGES.length) return
      if (nextIndex === currentIndex) return

      const nextDirection = nextIndex > currentIndex ? 1 : -1
      setIsTransitioning(true)
      setPageState([nextIndex, nextDirection])
      scrollContainerRef.current?.scrollTo({ top: 0 })
    },
    [currentIndex, isTransitioning],
  )

  const handleNext = useCallback(() => {
    navigateTo(currentIndex + 1)
  }, [currentIndex, navigateTo])

  const handlePrev = useCallback(() => {
    navigateTo(currentIndex - 1)
  }, [currentIndex, navigateTo])

  // Safety fallback to unlock navigation if animation callback is skipped
  useEffect(() => {
    if (!isTransitioning) return
    const timer = window.setTimeout(
      () => setIsTransitioning(false),
      (EDITORIAL_DURATION.page + 0.15) * 1000,
    )
    return () => window.clearTimeout(timer)
  }, [isTransitioning, currentIndex])

  // Keyboard navigation (ArrowRight / ArrowLeft) when no modal dialog is open
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return
      if (event.key === 'ArrowRight') {
        handleNext()
      } else if (event.key === 'ArrowLeft') {
        handlePrev()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleNext, handlePrev])

  const renderCurrentPage = () => {
    switch (currentIndex) {
      case 0:
        return <HeroSection onBeginStory={handleNext} />
      case 1:
        return <IntroductionSection />
      case 2:
        return <MemoriesGallery />
      case 3:
        return <LetterSection />
      case 4:
        return <WishesSection />
      case 5:
        return <ClosingSection />
      default:
        return null
    }
  }

  const activePage = STORY_PAGES[currentIndex]

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
        <CursorPetalTrail />
        <MusicPlayer music={backgroundMusic} />
        <main className="relative h-full w-full overflow-hidden">
          <AnimatePresence
            initial={false}
            mode="sync"
            custom={direction}
            onExitComplete={() => setIsTransitioning(false)}
          >
            <motion.div
              key={activePage?.id ?? currentIndex}
              custom={direction}
              variants={
                shouldReduceMotion ? pageFadeReducedVariants : pageSlideVariants
              }
              initial="enter"
              animate="center"
              exit="exit"
              ref={scrollContainerRef}
              className="editorial-scroll absolute inset-0 h-full w-full overflow-y-auto overflow-x-hidden pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-[calc(5.25rem+env(safe-area-inset-bottom))]"
            >
              {renderCurrentPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <PageNavigation
          pages={STORY_PAGES}
          currentIndex={currentIndex}
          isTransitioning={isTransitioning}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </MotionConfig>
  )
}

export default App
