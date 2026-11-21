import { motion } from 'framer-motion'
import { ShieldCheck, ArrowUpRight } from 'lucide-react'
import { AUDIENCE_SECTORS, DATA_SOURCES, TECHNOLOGY_STACK } from '../data/atlasData'

const NOT_ATLAS = [
  'A consumer navigation app',
  'A turn-by-turn route planner',
  'A live traffic alert feed',
  'A ride-hailing or dispatch platform',
]

export default function AudienceAndAdvantage({ onRequestAccess }) {
  return (
    <section id="sectors" className="relative scroll-mt-16">
      {/* DARK BAND: Who Atlas Is For */}
      <div data-surface="dark" className="bg-[#0B110F] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              Who Atlas Is For
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#F4F7F5]">
              Designed for the institutions responsible for how cities move.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.09]">
            {AUDIENCE_SECTORS.map((sector, idx) => (
              <motion.div
                key={sector.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="p-8 sm:p-9 border-r border-b border-white/[0.09] bg-[#0B110F] hover:bg-[#121C18] transition-colors"
              >
                <h3 className="font-display text-xl font-medium text-[#F4F7F5] mb-3">
                  {sector.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#94A39B] leading-relaxed">
                  {sector.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* WHITE BAND: The Atlas Advantage + Data & Architecture */}
      <div data-surface="light" className="bg-white border-t border-[#0F1714]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#15803D] font-medium mb-4">
                The Atlas Advantage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.08] text-[#0F1714] mb-6">
                A city is more than the sum of its roads.
              </h2>
              <p className="text-base sm:text-lg text-[#52605A] leading-relaxed mb-6">
                Traditional traffic tools look at isolated roads, routes, or intersections. Atlas
                models urban movement as an interdependent system—linking people, transit networks,
                infrastructure capacity, economic activity, and environmental shifts.
              </p>
              <p className="text-base text-[#52605A] leading-relaxed">
                Our core value is not showing individuals where to turn. It is giving the teams
                shaping cities clarity on how the city moves, why it moves that way, what will
                happen next, and how it can move better.
              </p>
            </div>

            {/* Clear Product Positioning Contrast */}
            <div className="lg:col-span-5 flex flex-col justify-between border border-[#0F1714]/10 bg-[#F8FAF8] p-8 rounded-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-4">
                  What Atlas Is Not
                </p>
                <ul className="space-y-2.5 mb-8">
                  {NOT_ATLAS.map((item) => (
                    <li key={item} className="text-sm text-[#52605A] flex items-center gap-3">
                      <span className="w-3 h-[1px] bg-[#0F1714]/25 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#0F1714]/10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#15803D] font-medium mb-3">
                    What Atlas Is
                  </p>
                  <p className="font-display text-lg text-[#0F1714] leading-snug">
                    An urban intelligence layer that helps cities understand, predict, simulate, and
                    improve how people and infrastructure move together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data, Technology & Privacy-Preserving Foundation */}
        <div className="border-t border-[#0F1714]/10 bg-[#F8FAF8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52605A] mb-4">
                  Data &amp; Architecture
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F1714] mb-4">
                  Built for privacy-preserving urban scale.
                </h3>
                <p className="text-sm text-[#52605A] leading-relaxed mb-6">
                  Atlas does not depend on identifying individuals or tracking personal journeys.
                  All mobility inputs are aggregated, anonymized, and governed to meet municipal
                  privacy standards.
                </p>
                <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#15803D] font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>AGGREGATED · ANONYMIZED · PRIVACY-FIRST</span>
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#0F1714]/10 lg:pl-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-5">
                  Urban Data Inputs
                </p>
                <ul className="space-y-3">
                  {DATA_SOURCES.map((source) => (
                    <li key={source} className="text-sm text-[#0F1714] flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] shrink-0" />
                      <span>{source}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#0F1714]/10 lg:pl-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-5">
                  Intelligence Stack
                </p>
                <ul className="space-y-3 mb-8">
                  {TECHNOLOGY_STACK.map((tech) => (
                    <li key={tech} className="text-sm text-[#0F1714] flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onRequestAccess}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#15803D] hover:text-[#166534] transition-colors cursor-pointer"
                >
                  Discuss a metropolitan pilot
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DARK CLOSING CTA BAND */}
      <div data-surface="dark" className="border-t border-white/[0.08] bg-[#0B110F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4F7F5] mb-3">
              Move from reacting to congestion to shaping how your city moves.
            </h2>
            <p className="text-base text-[#94A39B]">
              Start with urban mobility analysis, demand forecasting, and scenario simulation for
              your metropolitan region.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onRequestAccess}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#22C55E] text-[#090E0C] hover:bg-[#4ADE80] transition-colors rounded-sm cursor-pointer"
            >
              Request City Briefing
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
