import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { BackgroundMusicState } from '../../hooks/useBackgroundMusic'

interface MusicPlayerProps {
  music: BackgroundMusicState
}

export function MusicPlayer({ music }: MusicPlayerProps) {
  const {
    isPlaying,
    isMuted,
    volume,
    hasError,
    togglePlay,
    toggleMute,
    setVolume,
  } = music

  const playLabel = hasError
    ? 'Musik latar belum tersedia (public/audio/birthday-instrumental.mp3)'
    : isPlaying
      ? 'Jeda musik latar'
      : 'Putar musik latar'

  return (
    <aside
      aria-label="Kontrol musik latar"
      className="fixed top-[calc(0.875rem+env(safe-area-inset-top))] right-[calc(0.875rem+env(safe-area-inset-right))] z-40 sm:top-5 sm:right-6"
    >
      <div className="flex items-center gap-2 rounded-full border border-secondary/50 bg-background/90 p-1 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.75),0_0_16px_-6px_rgba(198,167,123,0.22)] backdrop-blur-md sm:gap-2.5 sm:px-3 sm:py-1.5">
        {/* Play / Pause primary button */}
        <button
          type="button"
          onClick={togglePlay}
          disabled={hasError}
          title={playLabel}
          aria-label={playLabel}
          aria-pressed={isPlaying}
          className="relative inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-primary text-foreground transition-colors duration-300 hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:h-8 sm:w-8"
        >
          {isPlaying && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full border border-secondary/40 opacity-35 motion-reduce:hidden"
            />
          )}
          {isPlaying ? (
            <Pause
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-secondary"
            />
          ) : (
            <Play
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="translate-x-[1px] text-secondary"
            />
          )}
        </button>

        {/* Desktop & Tablet compact music status + volume controls */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <Music
            size={13}
            strokeWidth={1.6}
            aria-hidden="true"
            className={isPlaying ? 'text-secondary' : 'text-muted'}
          />

          <button
            type="button"
            onClick={toggleMute}
            disabled={hasError}
            aria-label={isMuted ? 'Nyalakan suara musik' : 'Bisukan musik'}
            aria-pressed={isMuted}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {isMuted || volume === 0 ? (
              <VolumeX size={15} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Volume2 size={15} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            disabled={hasError}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Volume musik latar"
            className="h-1 w-16 cursor-pointer accent-secondary disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>
    </aside>
  )
}
