import AtlasLogo from './AtlasLogo'

export default function Footer() {
  return (
    <footer data-surface="dark" className="bg-[#090E0C] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="md:col-span-5 space-y-4">
            <AtlasLogo theme="dark" />
            <p className="text-sm text-[#94A39B] max-w-sm leading-relaxed">
              Understand Movement. Shape Tomorrow. AI-powered urban mobility and city movement
              intelligence for modern cities.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A39B]">
              Platform
            </p>
            <ul className="space-y-2 text-sm text-[#94A39B]">
              <li>
                <a href="#overview" className="hover:text-[#F4F7F5] transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[#F4F7F5] transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#simulation" className="hover:text-[#F4F7F5] transition-colors">
                  Simulation Engine
                </a>
              </li>
              <li>
                <a href="#workspace" className="hover:text-[#F4F7F5] transition-colors">
                  Intelligence Workspace
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A39B]">
              Data Governance
            </p>
            <p className="text-sm text-[#94A39B] leading-relaxed">
              Atlas operates exclusively on aggregated, anonymized urban movement datasets designed
              for public-sector transparency and privacy compliance.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#94A39B]">
          <span>© {new Date().getFullYear()} ATLAS URBAN INTELLIGENCE</span>
          <span>SMART CITIES · MOBILITY ANALYTICS · SIMULATION</span>
        </div>
      </div>
    </footer>
  )
}
