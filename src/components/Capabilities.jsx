import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CAPABILITIES } from '../data/atlasData'

export default function Capabilities() {
  const [selectedId, setSelectedId] = useState(CAPABILITIES[0].id)
  const selected = CAPABILITIES.find((c) => c.id === selectedId) || CAPABILITIES[0]

  return (
    <section
      id="capabilities"
      data-surface="light"
      className="relative bg-white border-t border-[#0F1714]/10 py-24 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#15803D] font-medium mb-4">
              Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#0F1714]">
              Built to explain how the city behaves, not merely display traffic.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52605A] max-w-md leading-relaxed">
            Select any intelligence module below to inspect the analytical signals and operational
            decisions it supports.
          </p>
        </div>

        {/* Clean 6-card architectural grid — zero number tags, zero pill clutter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0F1714]/10 mb-8 bg-white">
          {CAPABILITIES.map((cap) => {
            const isSelected = cap.id === selectedId
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setSelectedId(cap.id)}
                className={`group relative text-left p-8 sm:p-9 border-r border-b border-[#0F1714]/10 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#ECFDF5]/75'
                    : 'bg-white hover:bg-[#F8FAF8]'
                }`}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-[#15803D]"
                  />
                )}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-display text-xl font-medium text-[#0F1714] leading-snug">
                    {cap.title}
                  </h3>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 mt-1 transition-all ${
                      isSelected
                        ? 'text-[#15803D] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#52605A]/45 group-hover:text-[#0F1714]'
                    }`}
                  />
                </div>
                <p className="text-sm text-[#52605A] leading-relaxed">{cap.summary}</p>
              </button>
            )
          })}
        </div>

        {/* Integrated Deep-Dive Inspector for the active capability */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#0F1714]/10 bg-white rounded-sm overflow-hidden"
          >
            <div className="lg:col-span-7 p-8 sm:p-10 lg:border-r border-[#0F1714]/10">
              <h3 className="font-display text-2xl font-medium text-[#0F1714] mb-3">
                {selected.title}
              </h3>
              <p className="text-[15px] text-[#52605A] leading-relaxed mb-8">
                {selected.description}
              </p>

              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-4">
                Analytical Dimensions
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {selected.tracks.map((track) => (
                  <div
                    key={track}
                    className="flex items-start gap-2.5 text-sm text-[#0F1714]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] mt-1.5 shrink-0" />
                    <span>{track}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 bg-[#F1F5F2]/80 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#15803D] font-medium mb-3">
                  Operational Scenario
                </p>
                <h4 className="font-display text-lg font-medium text-[#0F1714] mb-3">
                  {selected.exampleTitle}
                </h4>
                <p className="text-sm text-[#52605A] leading-relaxed">
                  {selected.exampleBody}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#0F1714]/10 flex items-center justify-between text-xs font-mono text-[#52605A]">
                <span>MODELING BASIS</span>
                <span className="text-[#0F1714] font-medium">AGGREGATED NETWORK GRAPH</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
