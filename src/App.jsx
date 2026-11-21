import { useState, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemAndProcess from './components/ProblemAndProcess'
import Capabilities from './components/Capabilities'
import SimulationEngine from './components/SimulationEngine'
import IntelligenceWorkspace from './components/IntelligenceWorkspace'
import AudienceAndAdvantage from './components/AudienceAndAdvantage'
import AtlasVsNavigation from './components/AtlasVsNavigation'
import TeamAndTestimonials from './components/TeamAndTestimonials'
import Footer from './components/Footer'

const RequestAccessModal = lazy(() => import('./components/RequestAccessModal'))

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#0F1714]">
      <Navbar onRequestAccess={() => setModalOpen(true)} />
      <main>
        <Hero onRequestAccess={() => setModalOpen(true)} />
        <ProblemAndProcess />
        <Capabilities />
        <SimulationEngine />
        <IntelligenceWorkspace />
        <AudienceAndAdvantage onRequestAccess={() => setModalOpen(true)} />
        <AtlasVsNavigation />
        <TeamAndTestimonials onRequestAccess={() => setModalOpen(true)} />
      </main>
      <Footer />
      {modalOpen && (
        <Suspense fallback={null}>
          <RequestAccessModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </Suspense>
      )}
    </div>
  )
}
