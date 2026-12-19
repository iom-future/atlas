import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { URBAN_PROBLEMS, INTELLIGENCE_PROCESS } from '../data/atlasData'

export default function ProblemAndProcess() {
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const activeStep = INTELLIGENCE_PROCESS[activeStepIndex]

  return (
    <section className="relative">
      {/* PART 1 (WHITE): The Urban Reality */}
      <div data-surface="light" className="bg-white border-t border-[#0F1714]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52605A]">
                The Urban Reality
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#0F1714]">
                Cities move as connected systems. Most decisions are still made in silos.
              </h2>
              <p className="text-base text-[#52605A] leading-relaxed">
                Population growth, construction, public transit demand, economic activity, and
                environmental shifts continuously reshape urban movement. Yet planning teams are
                often forced to work from historical snapshots, disconnected traffic counts, and
                reactive interventions.
              </p>

              <div className="pt-4">
                <div className="relative overflow-hidden border border-[#0F1714]/10 bg-[#F8FAF8] rounded-sm">
                  <img
                    src={`${import.meta.env.BASE_URL}images/city-aerial-corridor.jpg`}
                    alt="Aerial twilight view of a multi-modal urban transit corridor and boulevard"
                    width="1200"
                    height="675"
                    className="w-full h-64 sm:h-72 object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="px-4 py-3 bg-white border-t border-[#0F1714]/10 flex items-center justify-between text-xs font-mono text-[#52605A]">
                    <span>METROPOLITAN ARTERIAL CORRIDOR</span>
                    <span className="text-[#15803D] font-medium">MULTI-MODAL FLOW</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Urban Problems — Clean architectural grid on white */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0F1714]/10 bg-white">
              {URBAN_PROBLEMS.map((problem, index) => (
                <motion.div
                  key={problem.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="p-8 sm:p-9 border-r border-b border-[#0F1714]/10 bg-white hover:bg-[#F8FAF8] transition-colors"
                >
                  <h3 className="font-display text-xl font-medium text-[#0F1714] mb-3.5">
                    {problem.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#52605A] leading-relaxed">
                    {problem.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2 (DARK): The Atlas Intelligence Process — Collect → Understand → Predict → Simulate → Improve */}
      <div data-surface="dark" className="bg-[#0B110F] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-28">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              The Intelligence Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4F7F5] leading-[1.12] mb-4">
              From fragmented urban signals to foresight before implementation.
            </h2>
            <p className="text-base text-[#94A39B] leading-relaxed">
              Stradavora combines historical baselines, current conditions, and predictive modeling
              into a single continuous loop for urban decision-making.
            </p>
          </div>

          {/* Interactive Process Pipeline */}
          <div className="grid grid-cols-2 sm:grid-cols-5 border border-white/[0.09] bg-[#0F1714] rounded-sm overflow-hidden mb-8">
            {INTELLIGENCE_PROCESS.map((step, idx) => {
              const isActive = idx === activeStepIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative text-left px-5 py-5 transition-colors cursor-pointer border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/[0.09] ${
                    isActive ? 'bg-[#16221D]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[2px] bg-[#22C55E]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-display text-base font-medium transition-colors ${
                        isActive ? 'text-[#F4F7F5]' : 'text-[#94A39B]'
                      }`}
                    >
                      {step.label}
                    </span>
                    {idx < INTELLIGENCE_PROCESS.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-white/20 hidden sm:block shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#94A39B] line-clamp-2 leading-relaxed">
                    {step.summary}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-10 border border-white/[0.09] bg-[#0F1714] rounded-sm"
            >
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-medium text-[#F4F7F5] mb-3">
                  {activeStep.label} — {activeStep.summary}
                </h3>
                <p className="text-base text-[#94A39B] leading-relaxed max-w-2xl">
                  {activeStep.description}
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/[0.09] lg:pl-8 flex flex-col justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A39B] mb-4">
                  Key Outputs &amp; Signals
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                  {activeStep.signals.map((sig) => (
                    <li key={sig} className="flex items-center gap-2.5 text-sm text-[#F4F7F5]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                      <span>{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
