import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { CORE_QUESTIONS } from '../data/atlasData'

export default function Hero({ onRequestAccess }) {
  return (
    <section className="relative flex flex-col justify-between overflow-hidden">
      {/* DARK HERO CANVAS — full screen height */}
      <div
        data-surface="dark"
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 bg-[#090E0C] overflow-hidden"
      >
        {/* Generated urban mesh visual backdrop */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-urban-mesh.jpg`}
            alt="Urban mobility network visualization across metropolitan arterial corridors"
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-45 hue-rotate-[-48deg] saturate-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090E0C] via-[#090E0C]/85 to-[#090E0C]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090E0C] via-transparent to-[#090E0C]/65" />
        </div>

        {/* Main Hero Editorial Block */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-8 lg:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-6">
              Urban Mobility &amp; City Movement Intelligence
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-medium leading-[1.03] text-[#F4F7F5] mb-7">
              Understand Movement.
              <br />
              <span className="text-[#94A39B]">Shape Tomorrow.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#94A39B] leading-relaxed max-w-2xl mb-10 font-normal">
              Stradavora brings together fragmented urban mobility signals so cities, transportation
              authorities, and planners can understand why congestion forms, anticipate shifting
              demand, and simulate infrastructure changes before they are built.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#simulation"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#22C55E] text-[#090E0C] hover:bg-[#4ADE80] transition-colors rounded-sm"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Explore Simulation Engine
              </a>
              <button
                type="button"
                onClick={onRequestAccess}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F4F7F5] border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/25 transition-colors rounded-sm cursor-pointer"
              >
                Request City Briefing
                <ArrowRight className="w-4 h-4 text-[#94A39B]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* WHITE SECTION TRANSITION: Diagnostic Questions Strip */}
      <div
        id="overview"
        data-surface="light"
        className="relative z-10 border-t border-[#0F1714]/10 bg-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0F1714]/10">
            {CORE_QUESTIONS.map((item, idx) => (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <h2 className="font-display text-[17px] font-medium text-[#0F1714] mb-2.5 leading-snug">
                  {item.question}
                </h2>
                <p className="text-sm text-[#52605A] leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
