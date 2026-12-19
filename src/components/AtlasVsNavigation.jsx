import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { COMPARISON_ROWS } from '../data/atlasData'

export default function AtlasVsNavigation() {
  return (
    <section
      id="comparison"
      data-surface="dark"
      className="relative bg-[#0B110F] border-t border-white/[0.08] py-24 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              Category Distinction
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#F4F7F5]">
              Stradavora vs. Navigation Sites.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#94A39B] leading-relaxed">
              Consumer navigation platforms are built to route individuals around existing traffic.
              Stradavora is built to help cities understand why movement behaves the way it does—and
              improve the underlying network.
            </p>
          </div>
        </div>

        {/* Clean Architectural Comparison Matrix */}
        <div className="border border-white/[0.09] bg-[#0F1714] rounded-sm overflow-hidden">
          {/* Header Row */}
          <div className="hidden md:grid md:grid-cols-12 border-b border-white/[0.09] bg-[#090E0C]">
            <div className="md:col-span-3 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A39B]">
              Dimension
            </div>
            <div className="md:col-span-5 px-6 py-4 border-l border-white/[0.09] font-mono text-[11px] uppercase tracking-[0.16em] text-[#22C55E]">
              Stradavora Urban Intelligence
            </div>
            <div className="md:col-span-4 px-6 py-4 border-l border-white/[0.09] font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A39B]">
              Consumer Navigation &amp; Map Sites
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-white/[0.08]">
            {COMPARISON_ROWS.map((row, idx) => (
              <motion.div
                key={row.dimension}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-3 px-6 py-5 md:py-6 flex items-start">
                  <span className="font-display text-base font-medium text-[#F4F7F5]">
                    {row.dimension}
                  </span>
                </div>

                <div className="md:col-span-5 px-6 py-4 md:py-6 md:border-l border-white/[0.08] bg-[#14201B]/65">
                  <p className="md:hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#22C55E] mb-1.5">
                    Stradavora
                  </p>
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#F4F7F5]/95 leading-relaxed">{row.atlas}</p>
                  </div>
                </div>

                <div className="md:col-span-4 px-6 py-4 pb-6 md:py-6 md:border-l border-white/[0.08]">
                  <p className="md:hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A39B] mb-1.5">
                    Navigation Sites
                  </p>
                  <div className="flex items-start gap-3">
                    <Minus className="w-4 h-4 text-[#94A39B]/55 shrink-0 mt-0.5" />
                    <p className="text-sm text-[#94A39B] leading-relaxed">{row.navigation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
