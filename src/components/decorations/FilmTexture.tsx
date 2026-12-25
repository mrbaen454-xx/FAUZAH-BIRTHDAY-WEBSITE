interface FilmTextureProps {
  withLightLeak?: boolean
  className?: string
}

export function FilmTexture({
  withLightLeak = false,
  className = '',
}: FilmTextureProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Subtle crisp editorial film grain */}
      <svg className="h-full w-full opacity-[0.045]">
        <filter id="editorial-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorial-film-grain)" />
      </svg>

      {withLightLeak && (
        <>
          <div
            style={{
              background:
                'radial-gradient(circle at 12% 18%, rgba(198, 167, 123, 0.14) 0%, rgba(17, 16, 19, 0) 52%)',
            }}
            className="absolute inset-0"
          />
          <div
            style={{
              background:
                'radial-gradient(circle at 88% 64%, rgba(94, 35, 46, 0.34) 0%, rgba(17, 16, 19, 0) 55%)',
            }}
            className="absolute inset-0"
          />
        </>
      )}
    </div>
  )
}
