import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, BarChart3, Building2, FileText, Clock } from 'lucide-react'
import { SPATIAL_LAYERS, PREDICTIVE_INSIGHTS } from '../data/atlasData'

const WORKSPACE_VIEWS = [
  { id: 'pulse', label: 'City Pulse', icon: Activity },
  { id: 'mobility', label: 'Mobility Analysis', icon: BarChart3 },
  { id: 'infrastructure', label: 'Infrastructure', icon: Building2 },
  { id: 'reports', label: 'Intelligence Reports', icon: FileText },
]

const TIME_SLOTS = [
  { hour: '07:30', label: 'AM Commute', activity: 84, demand: 88, congestion: 74, throughput: 91 },
  { hour: '12:00', label: 'Midday Core', activity: 68, demand: 62, congestion: 46, throughput: 96 },
  { hour: '17:45', label: 'PM Peak', activity: 93, demand: 95, congestion: 86, throughput: 82 },
  { hour: '20:30', label: 'Evening Activity', activity: 71, demand: 66, congestion: 41, throughput: 95 },
]

export default function IntelligenceWorkspace() {
  const [activeView, setActiveView] = useState('pulse')
  const [activeLayerId, setActiveLayerId] = useState('movement')
  const [timeIndex, setTimeIndex] = useState(2) // default 17:45 PM Peak

  const activeLayer = SPATIAL_LAYERS.find((l) => l.id === activeLayerId) || SPATIAL_LAYERS[0]
  const currentSlot = TIME_SLOTS[timeIndex]

  return (
    <section
      id="workspace"
      data-surface="light"
      className="relative bg-white border-t border-[#0F1714]/10 py-24 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#15803D] font-medium mb-4">
              Stradavora Intelligence Workspace &amp; Spatial Layers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#0F1714]">
              An analytical workspace built for urban decision-makers—not a consumer map.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#52605A] leading-relaxed">
              Spatial data acts as an analytical canvas rather than a navigation interface. Switch
              layers, inspect time-of-day rhythms, and review predictive intelligence in one unified
              system.
            </p>
          </div>
        </div>

        {/* Workspace Shell */}
        <div className="border border-[#0F1714]/12 bg-white rounded-sm overflow-hidden mb-16 shadow-xs">
          {/* Workspace Top Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-3.5 border-b border-[#0F1714]/10 bg-[#F1F5F2]">
            <div className="flex flex-wrap items-center gap-1">
              {WORKSPACE_VIEWS.map((view) => {
                const Icon = view.icon
                const active = activeView === view.id
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveView(view.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F1714] shadow-2xs border border-[#0F1714]/10'
                        : 'text-[#52605A] hover:text-[#0F1714] hover:bg-white/60 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#15803D]' : ''}`} />
                    {view.label}
                  </button>
                )
              })}
            </div>

            {/* Time-of-day selector */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <Clock className="w-3.5 h-3.5 text-[#52605A] shrink-0" />
              <div className="inline-flex border border-[#0F1714]/12 rounded-sm overflow-hidden">
                {TIME_SLOTS.map((slot, idx) => (
                  <button
                    key={slot.hour}
                    type="button"
                    onClick={() => setTimeIndex(idx)}
                    className={`px-2.5 py-1 transition-colors cursor-pointer ${
                      idx === timeIndex
                        ? 'bg-[#15803D] text-white font-medium'
                        : 'bg-white text-[#52605A] hover:text-[#0F1714]'
                    }`}
                  >
                    {slot.hour}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Rail: Spatial Layer Switcher */}
            <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#0F1714]/10 p-5 bg-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-3.5">
                Spatial Layers
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                {SPATIAL_LAYERS.map((layer) => {
                  const active = layer.id === activeLayerId
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`text-left px-3.5 py-2.5 rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#ECFDF5]/80 border-[#15803D]/30 text-[#0F1714]'
                          : 'bg-transparent border-transparent text-[#52605A] hover:bg-[#F8FAF8] hover:text-[#0F1714]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">{layer.label}</span>
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: active ? layer.accent : 'rgba(82,96,90,0.28)',
                          }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#0F1714]/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52605A] mb-2">
                  Active Layer Brief
                </p>
                <p className="text-xs text-[#52605A] leading-relaxed mb-4">
                  {activeLayer.description}
                </p>
                <div className="p-3.5 bg-[#F8FAF8] border border-[#0F1714]/10 rounded-sm">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#52605A] mb-1">
                    {activeLayer.metricLabel}
                  </p>
                  <p className="font-mono text-lg font-medium text-[#0F1714]">
                    {activeLayer.metricValue}
                  </p>
                  <p className="font-mono text-[11px] text-[#15803D] font-medium mt-0.5">
                    {activeLayer.metricDelta}
                  </p>
                </div>
              </div>
            </div>

            {/* Center: Interactive Analytical Spatial Canvas */}
            <div className="lg:col-span-6 relative bg-[#F4F7F5] bg-urban-grid min-h-[380px] sm:min-h-[430px] border-b lg:border-b-0 lg:border-r border-[#0F1714]/10 flex flex-col justify-between p-5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#52605A] z-10">
                <span>METRO CORE · {currentSlot.label.toUpperCase()}</span>
                <span className="text-[#0F1714] font-medium">
                  LAYER: {activeLayer.label.toUpperCase()}
                </span>
              </div>

              {/* Clean Analytical Vector City Graph */}
              <svg
                viewBox="0 0 560 320"
                className="w-full h-full my-2"
                aria-label="Analytical spatial city graph"
              >
                {/* District analytical polygons */}
                <g fill="#FFFFFF" stroke="#0F1714" strokeOpacity="0.12" strokeWidth="1">
                  <polygon points="35,40 165,30 190,125 50,140" />
                  <polygon points="180,32 345,25 360,130 205,128" />
                  <polygon points="360,28 515,45 500,145 372,132" />
                  <polygon points="55,158 195,145 215,270 40,260" />
                  <polygon points="210,146 370,146 385,280 228,274" />
                  <polygon points="385,150 518,162 525,275 398,282" />
                </g>

                {/* Subtle river channel */}
                <path
                  d="M 15 150 C 165 132, 340 135, 545 154"
                  fill="none"
                  stroke="#DCE6E0"
                  strokeWidth="12"
                />

                {/* Layer-specific visual representation */}
                {(activeLayerId === 'movement' || activeLayerId === 'predictions') && (
                  <g>
                    <path
                      d="M 60 85 C 160 90, 260 100, 465 92"
                      fill="none"
                      stroke="#15803D"
                      strokeWidth={currentSlot.activity > 80 ? '3' : '2'}
                      strokeOpacity="0.85"
                    />
                    <path
                      d="M 120 220 C 215 190, 315 170, 460 215"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="2.2"
                      strokeOpacity="0.8"
                    />
                    <path
                      d="M 275 45 L 295 270"
                      fill="none"
                      stroke={activeLayerId === 'predictions' ? '#B45309' : '#15803D'}
                      strokeWidth="2.5"
                      strokeDasharray={activeLayerId === 'predictions' ? '5 4' : 'none'}
                    />
                    <motion.circle
                      cx="282"
                      cy="146"
                      r={currentSlot.congestion > 70 ? 22 : 14}
                      fill={activeLayerId === 'predictions' ? '#B45309' : '#15803D'}
                      fillOpacity="0.16"
                      animate={{ r: [14, 24, 14] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                )}

                {activeLayerId === 'demand' && (
                  <g>
                    <circle cx="285" cy="205" r="56" fill="#15803D" fillOpacity="0.12" />
                    <circle cx="285" cy="205" r="28" fill="#15803D" fillOpacity="0.22" />
                    <circle cx="445" cy="100" r="42" fill="#0F766E" fillOpacity="0.16" />
                    <circle cx="120" cy="95" r="34" fill="#15803D" fillOpacity="0.11" />
                  </g>
                )}

                {activeLayerId === 'infrastructure' && (
                  <g strokeWidth="2.5" fill="none">
                    <path d="M 55 95 L 505 95" stroke="#15803D" strokeOpacity="0.85" />
                    <path d="M 60 215 L 510 215" stroke="#B45309" strokeOpacity="0.85" />
                    <path d="M 285 35 L 285 280" stroke="#0F766E" strokeOpacity="0.85" />
                    <rect x="278" y="88" width="14" height="14" fill="#FFFFFF" stroke="#15803D" />
                    <rect x="278" y="208" width="14" height="14" fill="#FFFFFF" stroke="#B45309" />
                  </g>
                )}

                {activeLayerId === 'activity' && (
                  <g>
                    <polygon points="210,146 370,146 385,280 228,274" fill="#15803D" fillOpacity="0.14" />
                    <polygon points="360,28 515,45 500,145 372,132" fill="#0F766E" fillOpacity="0.14" />
                    <text x="242" y="218" fill="#0F1714" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      CENTRAL COMMERCIAL
                    </text>
                    <text x="392" y="92" fill="#0F1714" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      HARBOR MIXED-USE
                    </text>
                  </g>
                )}

                {activeLayerId === 'disruptions' && (
                  <g>
                    <path d="M 210 215 L 365 215" stroke="#B45309" strokeWidth="3.5" strokeDasharray="6 4" />
                    <circle cx="288" cy="215" r="18" fill="#B45309" fillOpacity="0.18" />
                    <circle cx="288" cy="215" r="5" fill="#B45309" />
                    <circle cx="435" cy="96" r="12" fill="#B45309" fillOpacity="0.15" />
                    <circle cx="435" cy="96" r="4" fill="#B45309" />
                  </g>
                )}

                {/* Minimal district reference points */}
                <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#52605A">
                  <text x="64" y="65">WEST RESIDENTIAL</text>
                  <text x="220" y="55">NORTH CORRIDOR</text>
                  <text x="415" y="255">EAST INDUSTRIAL</text>
                </g>
              </svg>

              {/* Workspace contextual footer strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#0F1714]/10 text-[11px] font-mono text-[#52605A]">
                <span>VIEW: {WORKSPACE_VIEWS.find((v) => v.id === activeView)?.label.toUpperCase()}</span>
                <span>ANONYMIZED AGGREGATED GRAPH · 15-MIN INTERVAL</span>
              </div>
            </div>

            {/* Right Column: City Pulse & View Telemetry */}
            <div className="lg:col-span-3 p-5 bg-[#F8FAF8] flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52605A] mb-4">
                  City Pulse · {currentSlot.hour}
                </p>

                <div className="space-y-4 mb-6">
                  <PulseBar label="Urban Activity" value={currentSlot.activity} color="#0F766E" />
                  <PulseBar label="Transit Demand" value={currentSlot.demand} color="#15803D" />
                  <PulseBar label="Congestion Index" value={currentSlot.congestion} color="#B45309" />
                  <PulseBar label="Network Performance" value={currentSlot.throughput} color="#0F1714" />
                </div>

                <div className="pt-4 border-t border-[#0F1714]/10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52605A] mb-2.5">
                    {activeView === 'reports'
                      ? 'Latest Briefings'
                      : activeView === 'infrastructure'
                        ? 'Corridor Utilization'
                        : 'Observed Signal'}
                  </p>
                  {activeView === 'reports' ? (
                    <ul className="space-y-2 text-xs text-[#0F1714]">
                      <li className="pb-2 border-b border-[#0F1714]/[0.07]">
                        Q4 Harbor District Demand Forecast
                      </li>
                      <li className="pb-2 border-b border-[#0F1714]/[0.07]">
                        Central Bridge Bottleneck Attribution
                      </li>
                      <li>Bus Priority Scenario Comparison</li>
                    </ul>
                  ) : (
                    <p className="text-xs text-[#52605A] leading-relaxed">
                      {currentSlot.congestion > 75
                        ? 'Peak directional load converging on Central Bridge and Eastbound Rail Feeder. Adjacent north boulevard retains 44% spare capacity.'
                        : 'Balanced multi-modal distribution across inner and outer corridors. Transit headways operating within 96% schedule adherence.'}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0F1714]/10 font-mono text-[11px] text-[#52605A] flex items-center justify-between">
                <span>STATUS</span>
                <span className="text-[#15803D] font-medium">NOMINAL MODEL SYNC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 08: Predictive Urban Intelligence — "See what the city is becoming." */}
        <div className="pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#15803D] font-medium mb-3">
                Predictive Urban Intelligence
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F1714]">
                See what the city is becoming.
              </h3>
            </div>
            <p className="text-sm text-[#52605A] max-w-md">
              Historical baselines and current conditions combine to surface emerging pressure points
              before they cascade across the wider network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0F1714]/10 bg-white">
            {PREDICTIVE_INSIGHTS.map((insight) => {
              const toneColor =
                insight.tone === 'warning'
                  ? '#B45309'
                  : insight.tone === 'teal'
                    ? '#0F766E'
                    : '#15803D'
              return (
                <div
                  key={insight.status}
                  className="p-7 sm:p-8 border-r border-b border-[#0F1714]/10 bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: toneColor }}
                      />
                      <span className="font-display text-base font-medium text-[#0F1714]">
                        {insight.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#52605A] leading-relaxed mb-6">
                      {insight.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#0F1714]/[0.07] flex items-center justify-between gap-2 font-mono text-[11px] text-[#52605A]">
                    <span className="truncate text-[#0F1714]">{insight.corridor}</span>
                    <span className="shrink-0">{insight.window}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function PulseBar({ label, value, color }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-[#52605A]">{label}</span>
        <span className="font-mono text-[#0F1714] font-medium">{value}%</span>
      </div>
      <div className="h-1.5 bg-[#0F1714]/[0.08] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={false}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
