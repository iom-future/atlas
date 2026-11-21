import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import AtlasLogo from './AtlasLogo'

const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'simulation', label: 'Simulation', href: '#simulation' },
  { id: 'workspace', label: 'Workspace', href: '#workspace' },
  { id: 'sectors', label: 'Sectors', href: '#sectors' },
]

export default function Navbar({ onRequestAccess }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')
  const [isDarkSurface, setIsDarkSurface] = useState(true)

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 16)

      // Determine active nav section based on scroll position
      const triggerOffset = 140
      let current = NAV_LINKS[0].id

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= triggerOffset) {
          current = link.id
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id
      }

      setActiveSection(current)

      // Detect whether the band currently behind the navbar is dark or light
      const themedBands = document.querySelectorAll('[data-surface]')
      let darkBehindNav = true
      const navSampleY = 36

      themedBands.forEach((band) => {
        const rect = band.getBoundingClientRect()
        if (rect.top <= navSampleY && rect.bottom > navSampleY) {
          darkBehindNav = band.getAttribute('data-surface') === 'dark'
        }
      })

      setIsDarkSurface(darkBehindNav)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const headerClasses = isDarkSurface
    ? scrolled
      ? 'bg-[#090E0C]/90 backdrop-blur-md border-b border-white/[0.08]'
      : 'bg-transparent border-b border-transparent'
    : 'bg-white/92 backdrop-blur-md border-b border-[#0F1714]/10'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${headerClasses}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a
          href="#"
          onClick={() => setActiveSection('overview')}
          className="focus:outline-none"
        >
          <AtlasLogo theme={isDarkSurface ? 'dark' : 'light'} />
        </a>

        {/* Primary nav with non-travelling marker indicator (appears directly on active link, no dot) */}
        <nav className="hidden md:flex items-center gap-7 h-full" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-full inline-flex items-center text-sm transition-colors ${
                  isDarkSurface
                    ? isActive
                      ? 'text-[#F4F7F5] font-medium'
                      : 'text-[#94A39B] hover:text-[#F4F7F5]'
                    : isActive
                      ? 'text-[#0F1714] font-medium'
                      : 'text-[#52605A] hover:text-[#0F1714]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 inset-x-0 h-[2px] ${
                      isDarkSurface ? 'bg-[#22C55E]' : 'bg-[#15803D]'
                    }`}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="#workspace"
            onClick={() => setActiveSection('workspace')}
            className={`text-sm transition-colors ${
              isDarkSurface
                ? 'text-[#94A39B] hover:text-[#F4F7F5]'
                : 'text-[#52605A] hover:text-[#0F1714]'
            }`}
          >
            Explore Workspace
          </a>
          <button
            type="button"
            onClick={onRequestAccess}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
              isDarkSurface
                ? 'bg-[#22C55E] text-[#090E0C] hover:bg-[#4ADE80]'
                : 'bg-[#15803D] text-white hover:bg-[#166534]'
            }`}
          >
            Request Briefing
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden p-2 ${
            isDarkSurface
              ? 'text-[#94A39B] hover:text-[#F4F7F5]'
              : 'text-[#52605A] hover:text-[#0F1714]'
          }`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={`md:hidden backdrop-blur-lg border-b px-6 py-6 space-y-5 ${
            isDarkSurface
              ? 'bg-[#090E0C]/98 border-white/[0.08]'
              : 'bg-white/98 border-[#0F1714]/10'
          }`}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id)
                    setMobileOpen(false)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`pl-3 py-1.5 text-base border-l-2 transition-colors ${
                    isDarkSurface
                      ? isActive
                        ? 'border-[#22C55E] text-[#F4F7F5] font-medium'
                        : 'border-transparent text-[#94A39B] hover:text-[#F4F7F5]'
                      : isActive
                        ? 'border-[#15803D] text-[#0F1714] font-medium'
                        : 'border-transparent text-[#52605A] hover:text-[#0F1714]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
          <div
            className={`pt-4 border-t flex flex-col gap-3 ${
              isDarkSurface ? 'border-white/[0.08]' : 'border-[#0F1714]/10'
            }`}
          >
            <a
              href="#workspace"
              onClick={() => {
                setActiveSection('workspace')
                setMobileOpen(false)
              }}
              className={`text-sm py-2 ${isDarkSurface ? 'text-[#F4F7F5]' : 'text-[#0F1714]'}`}
            >
              Explore Workspace
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onRequestAccess()
              }}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-sm ${
                isDarkSurface
                  ? 'bg-[#22C55E] text-[#090E0C]'
                  : 'bg-[#15803D] text-white'
              }`}
            >
              Request Briefing
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
