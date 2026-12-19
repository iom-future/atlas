export default function AtlasLogo({
  className = 'w-7 h-7',
  showWordmark = true,
  theme = 'light',
}) {
  const isDark = theme === 'dark'
  const ink = isDark ? '#F4F7F5' : '#0F1714'
  const primaryGreen = isDark ? '#22C55E' : '#15803D'
  const secondaryTeal = isDark ? '#2DD4BF' : '#0F766E'
  const gridStroke = isDark ? 'rgba(244,247,245,0.22)' : 'rgba(15,23,20,0.18)'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Stradavora geometric S-corridor mark: interconnected urban arteries & central node */}
        <rect x="2.5" y="2.5" width="27" height="27" rx="4" stroke={gridStroke} strokeWidth="1" />
        <path
          d="M23.5 8.5H12.5C10 8.5 8.5 10 8.5 12.25C8.5 14.5 10 16 12.5 16H19.5C22 16 23.5 17.5 23.5 19.75C23.5 22 22 23.5 19.5 23.5H8.5"
          stroke={ink}
          strokeWidth="1.9"
          strokeLinecap="square"
        />
        <path d="M12.5 12.25H23.5" stroke={primaryGreen} strokeWidth="1.4" />
        <path d="M8.5 19.75H19.5" stroke={secondaryTeal} strokeWidth="1.4" />
        <rect x="14.5" y="14.5" width="3" height="3" fill={primaryGreen} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${
            isDark ? 'text-[#F4F7F5]' : 'text-[#0F1714]'
          }`}
        >
          Stradavora
        </span>
      )}
    </span>
  )
}
