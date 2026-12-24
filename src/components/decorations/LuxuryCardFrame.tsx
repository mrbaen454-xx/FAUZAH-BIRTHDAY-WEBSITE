interface LuxuryCardFrameProps {
  doubleBorder?: boolean
  className?: string
}

export function LuxuryCardFrame({
  doubleBorder = true,
  className = '',
}: LuxuryCardFrameProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
    >
      {doubleBorder && (
        <div className="absolute inset-2 border border-secondary/15 sm:inset-3" />
      )}
      <span className="absolute top-1.5 left-1.5 h-3 w-3 border-t border-l border-secondary/50 sm:top-2 sm:left-2" />
      <span className="absolute top-1.5 right-1.5 h-3 w-3 border-t border-r border-secondary/50 sm:top-2 sm:right-2" />
      <span className="absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-secondary/50 sm:bottom-2 sm:left-2" />
      <span className="absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-secondary/50 sm:bottom-2 sm:right-2" />
    </div>
  )
}
