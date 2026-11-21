export default function AtlasLogo({
  className = 'w-7 h-7',
  showWordmark = true,
  theme = 'light',
}) {
  const isDark = theme === 'dark'
  const ink = isDark ? '#F4F7F5' : '#0F1714'
  const primaryGreen = isDark ? '#22C55E' : '#15803D'
  const secondaryTeal = isDark ? '#2DD4BF' : '#0F766E'
  const mutedLine = isDark ? '#94A39B' : '#52605A'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Architectural structural frame representing interconnected urban systems */}
        <path
          d="M5 25L16 5L27 25"
          stroke={ink}
          strokeWidth="1.65"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M9.5 17H22.5" stroke={primaryGreen} strokeWidth="1.7" />
        <path d="M16 5V25" stroke={secondaryTeal} strokeWidth="1.25" strokeOpacity="0.85" />
        <path d="M10.5 25L16 17L21.5 25" stroke={mutedLine} strokeWidth="1" strokeOpacity="0.55" />
        <rect x="14.5" y="15.5" width="3" height="3" fill={ink} />
        <rect x="15" y="4" width="2" height="2" fill={primaryGreen} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${
            isDark ? 'text-[#F4F7F5]' : 'text-[#0F1714]'
          }`}
        >
          Atlas
        </span>
      )}
    </span>
  )
}
