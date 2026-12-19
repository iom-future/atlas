import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2 } from 'lucide-react'
import AtlasLogo from './AtlasLogo'

const ORG_TYPES = [
  'City Government',
  'Transportation Authority',
  'Urban Planning Practice',
  'Mobility Operator',
  'Infrastructure Developer',
  'Research Institution',
]

export default function RequestAccessModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    city: '',
    orgType: ORG_TYPES[0],
    focus: '',
  })

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setSubmitted(false)
    }, 250)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefing-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F1714]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg border border-[#0F1714]/15 bg-white rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#0F1714]/10 bg-[#F8FAF8]">
              <AtlasLogo className="w-6 h-6" />
              <button
                type="button"
                onClick={handleClose}
                className="p-1 text-[#52605A] hover:text-[#0F1714] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#15803D] mx-auto" />
                <h3
                  id="briefing-modal-title"
                  className="font-display text-2xl font-medium text-[#0F1714]"
                >
                  Briefing request received
                </h3>
                <p className="text-sm text-[#52605A] leading-relaxed max-w-sm mx-auto">
                  Thank you, {form.name || 'partner'}. Our urban intelligence team will follow up
                  regarding a tailored walkthrough for {form.city || 'your metropolitan area'}.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2.5 text-sm font-medium bg-[#15803D] text-white rounded-sm hover:bg-[#166534] transition-colors cursor-pointer"
                  >
                    Return to Stradavora
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
                <div className="mb-2">
                  <h3
                    id="briefing-modal-title"
                    className="font-display text-2xl font-medium text-[#0F1714] mb-1"
                  >
                    Request a City Briefing
                  </h3>
                  <p className="text-sm text-[#52605A]">
                    Explore mobility analysis, demand forecasting, and scenario simulation tailored
                    to your urban network.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#52605A] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Elena Vance"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF8] border border-[#0F1714]/15 rounded-sm text-[#0F1714] placeholder:text-[#52605A]/55 focus:outline-none focus:border-[#15803D] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#52605A] mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="elena@citytransit.gov"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF8] border border-[#0F1714]/15 rounded-sm text-[#0F1714] placeholder:text-[#52605A]/55 focus:outline-none focus:border-[#15803D] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#52605A] mb-1.5">
                      Organization Type
                    </label>
                    <select
                      value={form.orgType}
                      onChange={(e) => setForm({ ...form, orgType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF8] border border-[#0F1714]/15 rounded-sm text-[#0F1714] focus:outline-none focus:border-[#15803D] focus:bg-white"
                    >
                      {ORG_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#52605A] mb-1.5">
                      City / Metropolitan Area
                    </label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Zurich Metro"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF8] border border-[#0F1714]/15 rounded-sm text-[#0F1714] placeholder:text-[#52605A]/55 focus:outline-none focus:border-[#15803D] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#52605A] mb-1.5">
                    Primary Planning Focus
                  </label>
                  <textarea
                    rows={3}
                    value={form.focus}
                    onChange={(e) => setForm({ ...form, focus: e.target.value })}
                    placeholder="Corridor congestion analysis, transit expansion modeling, or development impact simulation..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAF8] border border-[#0F1714]/15 rounded-sm text-[#0F1714] placeholder:text-[#52605A]/55 focus:outline-none focus:border-[#15803D] focus:bg-white resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2.5 text-sm text-[#52605A] hover:text-[#0F1714] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium bg-[#15803D] text-white hover:bg-[#166534] transition-colors rounded-sm cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
