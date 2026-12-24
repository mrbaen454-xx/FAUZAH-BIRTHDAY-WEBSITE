import { useCallback, useEffect, useRef, useState } from 'react'

const INITIAL_VOLUME = 0.35
const FADE_IN_DURATION_MS = 900
const FADE_OUT_DURATION_MS = 550

export interface BackgroundMusicState {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  hasError: boolean
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (nextVolume: number) => void
}

export function useBackgroundMusic(src: string): BackgroundMusicState {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeFrameRef = useRef<number | null>(null)
  const volumeRef = useRef(INITIAL_VOLUME)
  const isMutedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(INITIAL_VOLUME)
  const [hasError, setHasError] = useState(false)

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current)
      fadeFrameRef.current = null
    }
  }, [])

  const animateVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      durationMs: number,
      onComplete?: () => void,
    ) => {
      cancelFade()
      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / durationMs, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased))

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(tick)
        } else {
          fadeFrameRef.current = null
          onComplete?.()
        }
      }

      fadeFrameRef.current = window.requestAnimationFrame(tick)
    },
    [cancelFade],
  )

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'metadata'
    audio.volume = INITIAL_VOLUME
    audioRef.current = audio

    const handleError = () => {
      setHasError(true)
      setIsPlaying(false)
    }

    const handleCanPlay = () => {
      setHasError(false)
    }

    audio.addEventListener('error', handleError)
    audio.addEventListener('canplay', handleCanPlay)

    return () => {
      cancelFade()
      audio.pause()
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.src = ''
      audioRef.current = null
    }
  }, [src, cancelFade])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio || hasError) return

    if (isPlaying) {
      setIsPlaying(false)
      animateVolume(audio, audio.volume, 0, FADE_OUT_DURATION_MS, () => {
        audio.pause()
      })
      return
    }

    const targetVolume = isMutedRef.current ? 0 : volumeRef.current
    audio.volume = 0
    audio
      .play()
      .then(() => {
        setIsPlaying(true)
        animateVolume(audio, 0, targetVolume, FADE_IN_DURATION_MS)
      })
      .catch(() => {
        setHasError(true)
        setIsPlaying(false)
      })
  }, [animateVolume, hasError, isPlaying])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    const nextMuted = !isMutedRef.current
    isMutedRef.current = nextMuted
    setIsMuted(nextMuted)

    if (!audio) return
    cancelFade()
    audio.muted = nextMuted
    if (!nextMuted && isPlaying) {
      audio.volume = volumeRef.current
    }
  }, [cancelFade, isPlaying])

  const setVolume = useCallback(
    (nextVolume: number) => {
      const clamped = Math.max(0, Math.min(1, nextVolume))
      volumeRef.current = clamped
      setVolumeState(clamped)

      const audio = audioRef.current
      if (!audio) return
      cancelFade()

      if (clamped > 0 && isMutedRef.current) {
        isMutedRef.current = false
        setIsMuted(false)
        audio.muted = false
      }

      audio.volume = clamped
    },
    [cancelFade],
  )

  return {
    isPlaying,
    isMuted,
    volume,
    hasError,
    togglePlay,
    toggleMute,
    setVolume,
  }
}
