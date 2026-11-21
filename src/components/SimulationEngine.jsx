import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, ArrowRightLeft } from 'lucide-react'
import { SIMULATION_SCENARIOS } from '../data/atlasData'

export default function SimulationEngine() {
  const [scenarioId, setScenarioId] = useState(SIMULATION_SCENARIOS[0].id)
  const [viewMode, setViewMode] = useState('proposed') // 'baseline' | 'proposed'

  const scenario =
    SIMULATION_SCENARIOS.find((s) => s.id === scenarioId) || SIMULATION_SCENARIOS[0]
  const activeMetrics = viewMode === 'proposed' ? scenario.proposed : scenario.baseline
  const isProposed = viewMode === 'proposed'

  return (
    <section
      id="simulation"
      data-surface="dark"
      className="relative bg-[#090E0C] border-t border-white/[0.08] py-24 lg:py-32 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              The City Simulation Engine
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] text-[#F4F7F5]">
              What if we changed the city?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#94A39B] leading-relaxed">
              Test proposed transit corridors, road closures, signal interventions, or new
              commercial districts against the live urban network—comparing current conditions with
              modeled network outcomes before committing capital.
            </p>
          </div>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {SIMULATION_SCENARIOS.map((item) => {
            const active = item.id === scenarioId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioId(item.id)}
                className={`px-4 py-2.5 text-sm transition-colors rounded-sm border cursor-pointer ${
                  active
                    ? 'bg-[#22C55E] text-[#090E0C] border-[#22C55E] font-medium'
                    : 'bg-[#0F1714] text-[#94A39B] border-white/[0.09] hover:text-[#F4F7F5] hover:border-white/25'
                }`}
              >
                {item.shortTitle}
              </button>
            )
          })}
        </div>

        {/* Main Interactive Simulation Frame */}
        <div className="border border-white/[0.09] bg-[#0F1714] rounded-sm overflow-hidden">
          {/* Top Control Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#090E0C]/85">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-medium text-[#F4F7F5] truncate">
                {scenario.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A39B] truncate">{scenario.prompt}</p>
            </div>

            {/* Current State vs Proposed Scenario Switch */}
            <div className="inline-flex items-center p-1 bg-[#0F1714] border border-white/[0.09] rounded-sm shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('baseline')}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                  !isProposed
                    ? 'bg-[#1A2621] text-[#F4F7F5]'
                    : 'text-[#94A39B] hover:text-[#F4F7F5]'
                }`}
              >
                Current State
              </button>
              <button
                type="button"
                onClick={() => setViewMode('proposed')}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                  isProposed
                    ? 'bg-[#22C55E] text-[#090E0C] font-medium'
                    : 'text-[#94A39B] hover:text-[#F4F7F5]'
                }`}
              >
                Proposed Scenario
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Dark Spatial Simulation Canvas */}
            <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[440px] bg-[#090E0C] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <img
                src={`${import.meta.env.BASE_URL}images/simulation-district.jpg`}
                alt="Architectural scale model of urban district network for simulation"
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-45 hue-rotate-[-45deg] saturate-90"
              />
              <div className="absolute inset-0 bg-[#090E0C]/50" />

              {/* Interactive Network Overlay */}
              <svg
                viewBox="0 0 840 400"
                className="relative z-10 w-full h-full min-h-[380px] sm:min-h-[440px]"
                aria-label={`${scenario.title} spatial simulation`}
              >
                {/* Faint structural urban street lattice */}
                <g stroke="#F4F7F5" strokeOpacity="0.08" strokeWidth="1">
                  <line x1="0" y1="100" x2="840" y2="100" />
                  <line x1="0" y1="205" x2="840" y2="205" />
                  <line x1="0" y1="305" x2="840" y2="305" />
                  <line x1="180" y1="0" x2="180" y2="400" />
                  <line x1="420" y1="0" x2="420" y2="400" />
                  <line x1="640" y1="0" x2="640" y2="400" />
                </g>

                {/* Secondary connected network corridor */}
                <path
                  d={scenario.svgState.secondaryPath}
                  fill="none"
                  stroke={isProposed ? '#2DD4BF' : '#94A39B'}
                  strokeWidth={isProposed ? '2' : '1.5'}
                  strokeOpacity={isProposed ? '0.68' : '0.45'}
                  strokeDasharray={isProposed ? 'none' : '4 4'}
                />

                {/* Primary Intervention Corridor */}
                <motion.path
                  key={`${scenario.id}-${viewMode}-base`}
                  d={scenario.svgState.highlightPath}
                  fill="none"
                  stroke={isProposed ? '#22C55E' : '#F59E0B'}
                  strokeWidth={isProposed ? '3.5' : '3'}
                  strokeOpacity="0.92"
                  initial={{ pathLength: 0.3, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Animated directional movement pulse along corridor */}
                <motion.path
                  key={`${scenario.id}-${viewMode}-pulse`}
                  d={scenario.svgState.highlightPath}
                  fill="none"
                  stroke="#F4F7F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="24 220"
                  initial={{ strokeDashoffset: 244 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: isProposed ? 3.2 : 5.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />

                {/* Relieved / Improved Corridor Nodes */}
                {scenario.svgState.relievedNodes.map((node, i) => (
                  <g key={`relieved-${i}`}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isProposed ? 14 : 10}
                      fill={isProposed ? '#22C55E' : '#F59E0B'}
                      fillOpacity="0.18"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="4.5"
                      fill={isProposed ? '#22C55E' : '#F59E0B'}
                      stroke="#090E0C"
                      strokeWidth="1.5"
                    />
                    <g transform={`translate(${node.x + 12}, ${node.y - 10})`}>
                      <rect
                        x="0"
                        y="-11"
                        width={node.label.length * 6.4 + 14}
                        height="20"
                        rx="2"
                        fill="#090E0C"
                        fillOpacity="0.9"
                        stroke={isProposed ? '#22C55E' : '#F59E0B'}
                        strokeOpacity="0.5"
                        strokeWidth="1"
                      />
                      <text
                        x="7"
                        y="2.5"
                        fill="#F4F7F5"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {isProposed ? node.label : 'Baseline Congestion'}
                      </text>
                    </g>
                  </g>
                ))}

                {/* Secondary Pressure / Watch Nodes */}
                {isProposed &&
                  scenario.svgState.pressureNodes.map((node, i) => (
                    <g key={`pressure-${i}`}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="14"
                        fill="#F59E0B"
                        fillOpacity="0.18"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="4.5"
                        fill="#F59E0B"
                        stroke="#090E0C"
                        strokeWidth="1.5"
                      />
                      <g transform={`translate(${node.x + 12}, ${node.y + 6})`}>
                        <rect
                          x="0"
                          y="-11"
                          width={node.label.length * 6.4 + 14}
                          height="20"
                          rx="2"
                          fill="#090E0C"
                          fillOpacity="0.9"
                          stroke="#F59E0B"
                          strokeOpacity="0.55"
                          strokeWidth="1"
                        />
                        <text
                          x="7"
                          y="2.5"
                          fill="#F59E0B"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    </g>
                  ))}
              </svg>

              {/* Canvas Legend */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#090E0C]/90 backdrop-blur-sm border border-white/[0.09] rounded-sm text-[11px] font-mono text-[#94A39B]">
                <div className="flex flex-wrap items-center gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                    Intervention Corridor
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                    Improved Throughput
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    Elevated Strain / Watch Area
                  </span>
                </div>
                <span className="text-[#F4F7F5] uppercase">
                  {isProposed ? 'SIMULATED STATE' : 'CURRENT BASELINE'}
                </span>
              </div>
            </div>

            {/* Right Telemetry & Comparison Panel */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between bg-[#0F1714]">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#94A39B] pb-4 mb-5 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-[#22C55E]" />
                    NETWORK IMPACT
                  </span>
                  <span>{isProposed ? 'VS. BASELINE' : 'OBSERVED'}</span>
                </div>

                <p className="text-sm text-[#94A39B] leading-relaxed mb-6">
                  {scenario.interventionSummary}
                </p>

                {/* Key Metrics Table */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${scenario.id}-${viewMode}`}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3.5 mb-7"
                  >
                    <MetricRow
                      label="Peak Corridor Delay"
                      value={activeMetrics.peakDelay}
                      delta={isProposed ? scenario.deltas.peakDelay : null}
                      positiveGood={scenario.deltas.peakDelay.startsWith('-')}
                    />
                    <MetricRow
                      label="Network Saturation"
                      value={activeMetrics.networkLoad}
                      delta={isProposed ? scenario.deltas.networkLoad : null}
                      positiveGood={scenario.deltas.networkLoad.startsWith('-')}
                    />
                    <MetricRow
                      label="Public Transit Share"
                      value={activeMetrics.transitShare}
                      delta={isProposed ? scenario.deltas.transitShare : null}
                      positiveGood={scenario.deltas.transitShare.startsWith('+')}
                    />
                    <MetricRow
                      label="Active Bottlenecks"
                      value={activeMetrics.bottlenecks}
                      delta={isProposed ? scenario.deltas.bottlenecks : null}
                      positiveGood={scenario.deltas.bottlenecks.startsWith('-')}
                    />
                    <MetricRow
                      label="Avg Corridor Speed"
                      value={activeMetrics.corridorSpeed}
                      delta={null}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Areas of Improvement vs Secondary Strain */}
                <div className="space-y-4 pt-5 border-t border-white/[0.08]">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#22C55E] mb-2">
                      Areas of Improvement
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#F4F7F5]/90">
                      {scenario.improvedAreas.map((area) => (
                        <li key={area}>— {area}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F59E0B] mb-2">
                      Secondary Watch Points
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#94A39B]">
                      {scenario.watchAreas.map((area) => (
                        <li key={area}>— {area}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center gap-2 text-[11px] font-mono text-[#94A39B]">
                <Layers className="w-3.5 h-3.5 text-[#22C55E]" />
                <span>COUNTERFACTUAL GRAPH MODELING · ILLUSTRATIVE CITY DATA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MetricRow({ label, value, delta, positiveGood }) {
  return (
    <div className="flex items-baseline justify-between py-2 border-b border-white/[0.06] last:border-b-0">
      <span className="text-xs text-[#94A39B]">{label}</span>
      <div className="flex items-baseline gap-2.5 font-mono">
        <span className="text-sm font-medium text-[#F4F7F5]">{value}</span>
        {delta && (
          <span
            className={`text-xs ${
              positiveGood ? 'text-[#22C55E]' : 'text-[#F59E0B]'
            }`}
          >
            {delta}
          </span>
        )}
      </div>
    </div>
  )
}
