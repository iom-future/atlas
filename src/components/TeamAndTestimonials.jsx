import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS, TESTIMONIALS } from '../data/atlasData'

const Hyperspeed = lazy(() => import('./Hyperspeed'))

function PortraitFrame({ name, role, src }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (failed) {
    return (
      <div className="aspect-[4/4.3] w-full bg-[#ECEFED] bg-urban-grid border-b border-[#0F1714]/10 flex flex-col items-center justify-center p-6 select-none">
        <div className="w-20 h-20 rounded-full border border-[#0F1714]/15 bg-white flex items-center justify-center mb-3">
          <span className="font-display text-2xl font-medium text-[#0F1714] tracking-tight">
            {initials}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52605A]">
          {name}
        </span>
      </div>
    )
  }

  return (
    <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#F1F5F2] border-b border-[#0F1714]/10">
      <img
        src={src}
        alt={`${name}, ${role}`}
        width="720"
        height="960"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

function TestimonialAvatar({ name, src }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .replace(/^(Engr\.|Dr\.)\s+/i, '')
    .split(/[\s-]+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (failed) {
    return (
      <div className="w-11 h-11 rounded-full border border-white/15 bg-[#16221D] shrink-0 flex items-center justify-center select-none">
        <span className="font-mono text-xs font-medium text-[#22C55E]">{initials}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      width="44"
      height="44"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="w-11 h-11 rounded-full object-cover object-top border border-white/15 shrink-0 bg-[#16221D]"
    />
  )
}

export default function TeamAndTestimonials({ onRequestAccess }) {
  const ctaRef = useRef(null)
  const [loadHyperspeed, setLoadHyperspeed] = useState(false)

  useEffect(() => {
    const el = ctaRef.current
    if (!el || loadHyperspeed) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadHyperspeed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '320px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadHyperspeed])
  return (
    <section className="relative">
      {/* WHITE BAND: Team of Six */}
      <div
        id="team"
        data-surface="light"
        className="bg-white border-t border-[#0F1714]/10 py-24 lg:py-32 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#15803D] font-medium mb-4">
                Leadership &amp; Engineering
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#0F1714]">
                The team building the intelligence layer for modern cities.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#52605A] leading-relaxed">
                Urban transport engineers, geospatial architects, AI researchers, and civic product
                designers working together to make city movement legible.
              </p>
            </div>
          </div>

          {/* Clean 6-member editorial portrait grid — zero number tags, zero pill clutter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0F1714]/10">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group border-r border-b border-[#0F1714]/10 bg-white hover:bg-[#F8FAF8] transition-colors flex flex-col"
              >
                <PortraitFrame name={member.name} role={member.role} src={member.image} />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#0F1714] mb-1">
                      {member.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#15803D] font-medium mb-3.5">
                      {member.role}
                    </p>
                    <p className="text-sm text-[#52605A] leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* DARK BAND: Institutional Testimonials */}
      <div
        id="testimonials"
        data-surface="dark"
        className="bg-[#090E0C] border-t border-white/[0.08] py-24 lg:py-32 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              From Planning Teams
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#F4F7F5]">
              Trusted by the planners and engineers shaping urban mobility.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-white/[0.09]">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="p-8 sm:p-9 border-r border-b border-white/[0.09] bg-[#0F1714]/70 flex flex-col justify-between gap-8"
              >
                <p className="text-[15px] sm:text-base text-[#F4F7F5]/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="pt-5 border-t border-white/[0.08] flex items-center gap-3.5">
                  <TestimonialAvatar name={item.author} src={item.avatar} />
                  <div className="min-w-0">
                    <p className="font-display text-base font-medium text-[#F4F7F5] truncate">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#94A39B] mt-0.5">{item.role}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#22C55E] mt-1">
                      {item.organization}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>

      {/* CLOSING CTA BAND with lazy-loaded Hyperspeed urban highway light-trail background */}
      <div
        ref={ctaRef}
        data-surface="dark"
        className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B09] min-h-[420px] sm:min-h-[460px] flex items-center"
      >
        {loadHyperspeed && (
          <Suspense fallback={null}>
            <Hyperspeed
              curve="winding"
              curvature={1}
              speed={1}
              boost={3}
              fov={90}
              boostFov={130}
              lanes={3}
              roadWidth={10}
              medianWidth={2}
              density={40}
              trailLength={1}
              lightSize={1}
              poles={20}
              dust={100}
              glow={0.6}
              reflections={0.5}
              roadOpacity={0.14}
              steer={0.35}
              tailColors={['#15803D', '#22C55E', '#16A34A']}
              headColors={['#2DD4BF', '#4ADE80', '#0F766E']}
              poleColors={['#22C55E']}
              theme="dark"
              interactive
            />
          </Suspense>
        )}

        {/* Readability vignette — pointer-events-none so clicking/holding boosts Hyperspeed */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#080B09]/92 via-[#080B09]/65 to-[#080B09]/45"
        />

        <div className="relative z-10 pointer-events-none max-w-7xl mx-auto w-full px-6 lg:px-10 py-24 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E] mb-4">
              Click &amp; Hold To Accelerate Network Flow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] text-[#F4F7F5] mb-4">
              Move from reacting to congestion to shaping how your city moves.
            </h2>
            <p className="text-base text-[#94A39B] leading-relaxed">
              Start with urban mobility analysis, demand forecasting, and scenario simulation for
              your metropolitan region.
            </p>
          </div>
          <div className="shrink-0 pointer-events-auto">
            <button
              type="button"
              onClick={onRequestAccess}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#22C55E] text-[#080B09] hover:bg-[#4ADE80] transition-colors rounded-sm cursor-pointer"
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
