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
      className={`pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(198,167,123,0.05)] select-none ${className}`}
    >
      {doubleBorder && (
        <div className="absolute inset-2 border border-secondary/35 sm:inset-3" />
      )}
      <span className="absolute top-1.5 left-1.5 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-secondary/85 sm:top-2 sm:left-2" />
      <span className="absolute top-1.5 right-1.5 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-secondary/85 sm:top-2 sm:right-2" />
      <span className="absolute bottom-1.5 left-1.5 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-secondary/85 sm:bottom-2 sm:left-2" />
      <span className="absolute bottom-1.5 right-1.5 h-4 w-4 border-b-[1.5px] border-r-[1.5px] border-secondary/85 sm:bottom-2 sm:right-2" />
    </div>
  )
}
