import React, { lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { existingCopy } from '@/content/existingCopy'
import { StaticLandingPoster } from '@/experience/components/StaticLandingPoster'
import { LiveTelemetryRibbon } from '@/components/landing/LiveTelemetryRibbon'
import { PlatformArchitecture } from '@/components/landing/PlatformArchitecture'
import { SystemCapabilities } from '@/components/landing/SystemCapabilities'
import { MentorsSection } from '@/components/landing/MentorsSection'
import { TeamSection } from '@/components/landing/TeamSection'
import { BusinessOpportunity } from '@/components/landing/BusinessOpportunity'
import { FutureImpact } from '@/components/landing/FutureImpact'
import { LandingFooter } from '@/components/landing/LandingFooter'
import '@/styles/tokens.css'
import '@/styles/landing-redesign.css'

const LandingJourney = lazy(() =>
  import('@/experience/LandingJourney').then(({ LandingJourney }) => ({
    default: LandingJourney,
  })),
)

export const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/login')
  }

  const handleExploreClick = () => {
    document.getElementById('system')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="landing-shell sswh-experience min-h-screen flex flex-col font-sans selection:bg-[#5494DA] selection:text-white">
      <main className="landing-main flex-1">
        <Suspense
          fallback={
            <StaticLandingPoster
              onGetStarted={handleGetStarted}
              onExplore={handleExploreClick}
            />
          }
        >
          <LandingJourney onGetStarted={handleGetStarted} />
        </Suspense>

        {/* Architectural Hydrological Flow Ribbon Divider */}
        <div className="relative z-10 border-y border-[#D1E2F5] bg-white py-3.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#4A637D]">
            <span className="inline-flex items-center gap-2 text-[#1F5FA6] font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#5494DA]" />
              CLOSED-LOOP WATER LIFECYCLE
            </span>
            <span className="hidden md:inline text-[#0E1B2A]">
              {existingCopy.lifecycle}
            </span>
            <span className="text-[#5494DA]">SIMULATED DEMO ENVIRONMENT</span>
          </div>
        </div>

        <LiveTelemetryRibbon />
        <PlatformArchitecture />
        <div id="technology" className="landing-section-anchor">
          <SystemCapabilities />
        </div>
        <div id="sustainability" className="landing-section-anchor">
          <BusinessOpportunity />
          <FutureImpact />
        </div>
        <div id="about" className="landing-section-anchor">
          <MentorsSection />
          <TeamSection />
        </div>
        <section className="landing-final-cta relative z-10 overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 text-[#86CEFA] text-xs font-mono uppercase tracking-[0.2em] mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-[#73B9EE]" />
              <span>READY FOR REAL-TIME OPERATIONS</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-light tracking-tight mb-6">
              {existingCopy.finalCta.heading}
            </h2>

            <p className="font-sans text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-10">
              {existingCopy.finalCta.description}
            </p>

            <button
              onClick={handleGetStarted}
              className="inline-flex items-center gap-3 px-9 py-4 bg-[#5494DA] hover:bg-[#73B9EE] text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm transition-all duration-300 shadow-xl shadow-[#5494DA]/20 active:scale-[0.98] cursor-pointer"
              id="cta-enter-dashboard-btn"
            >
              <span>{existingCopy.finalCta.button}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
