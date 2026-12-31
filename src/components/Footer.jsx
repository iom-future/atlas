import { MapPin } from 'lucide-react'
import { OFFICE_ADDRESS } from '../data/atlasData'

const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'Team', href: '#team' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Stradavora vs. Navigation', href: '#comparison' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'Core Capabilities', href: '#capabilities' },
      { label: 'Simulation Engine', href: '#simulation' },
      { label: 'Intelligence Workspace', href: '#workspace' },
      { label: 'Predictive Intelligence', href: '#workspace' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Urban Intelligence Briefs', href: '#workspace' },
      { label: 'Spatial Layers', href: '#workspace' },
      { label: 'Methodology', href: '#overview' },
      { label: 'City Pilots', href: '#sectors' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Architecture', href: '#sectors' },
      { label: 'Data Anonymization', href: '#sectors' },
      { label: 'Terms of Use', href: '#' },
      { label: 'Governance Policy', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer
      data-surface="dark"
      className="relative bg-[#080A09] border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 sm:pt-20">
        {/* Top 5-column link grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 pb-14">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-display text-sm font-semibold text-[#F4F7F5] mb-5">
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#94A39B] hover:text-[#F4F7F5] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 5th column: Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F7F5] mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-[#94A39B]">
              <li>
                <a
                  href="mailto:briefings@stradavora.com"
                  className="hover:text-[#F4F7F5] transition-colors"
                >
                  briefings@stradavora.com
                </a>
              </li>
              <li className="font-mono text-xs">+234 01 440 8200</li>
              <li className="font-mono text-xs">Lagos · Abuja · London</li>
            </ul>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="border-t border-white/[0.12] pt-8 pb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2.5 text-sm text-[#94A39B]">
            <address className="not-italic flex items-start gap-2 text-[#F4F7F5]/90 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{OFFICE_ADDRESS.formatted}</span>
            </address>
            <p>© {new Date().getFullYear()} Stradavora Urban Intelligence. All rights reserved.</p>
          </div>

          {/* Crisp circular monochrome social icons */}
          <div className="flex items-center gap-3">
            <a
              href="#overview"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-[#F4F7F5] text-[#080A09] hover:bg-white transition-colors inline-flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
            <a
              href="#overview"
              aria-label="X"
              className="w-9 h-9 rounded-full bg-[#F4F7F5] text-[#080A09] hover:bg-white transition-colors inline-flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="#overview"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#F4F7F5] text-[#080A09] hover:bg-white transition-colors inline-flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Monumental bottom faded brand title */}
        <div
          aria-hidden="true"
          className="pt-2 pb-4 sm:pb-6 select-none pointer-events-none overflow-hidden"
        >
          <p className="font-display font-bold tracking-[-0.04em] leading-[0.84] text-[clamp(3.2rem,13.5vw,11.5rem)] bg-gradient-to-b from-white/[0.14] via-white/[0.07] to-transparent bg-clip-text text-transparent text-center">
            Stradavora
          </p>
        </div>
      </div>
    </footer>
  )
}
