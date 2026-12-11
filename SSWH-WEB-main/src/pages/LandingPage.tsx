import React, { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { existingCopy } from '@/content/existingCopy'
import { getStageIndexForAnchor } from '@/content/stages'
import { LandingNav } from '@/components/landing/LandingNav'
import { HeroSection } from '@/components/landing/HeroSection'
import { WaterProblemSection } from '@/components/landing/WaterProblemSection'
import { IntroducingSSWHSection } from '@/components/landing/IntroducingSSWHSection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { KeyFeaturesSection } from '@/components/landing/KeyFeaturesSection'
import { ApplicationsImpactSection } from '@/components/landing/ApplicationsImpactSection'
import { MentorsSection } from '@/components/landing/MentorsSection'
import { TeamSection } from '@/components/landing/TeamSection'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { StaticLandingPoster } from '@/experience/components/StaticLandingPoster'
import '@/styles/tokens.css'
import '@/styles/landing-redesign.css'

const LandingJourney = lazy(() =>
  import('@/experience/LandingJourney').then(({ LandingJourney }) => ({
    default: LandingJourney,
  })),
)

export const LandingPage: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0)
  const jumpToStageRef = useRef<
    | ((
        stageIndex: number,
        options?: { immediate?: boolean; updateHash?: boolean },
      ) => void)
    | null
  >(null)

  const handleControllerReady = useCallback(
    (
      jumpFn: (
        stageIndex: number,
        options?: { immediate?: boolean; updateHash?: boolean },
      ) => void,
    ) => {
      jumpToStageRef.current = jumpFn
    },
    [],
  )

  const handleNavigate = useCallback((anchor: string) => {
    const stageIdx = getStageIndexForAnchor(anchor)
    if (stageIdx > 0 && jumpToStageRef.current) {
      jumpToStageRef.current(stageIdx)
      return
    }
    if (anchor === 'system' && jumpToStageRef.current) {
      jumpToStageRef.current(1)
      return
    }

    const target = document.getElementById(anchor)
    if (!target) return
    window.history.pushState(null, '', `#${anchor}`)
    const distance = Math.abs(target.getBoundingClientRect().top)
    target.scrollIntoView({
      behavior: distance > window.innerHeight * 2.5 ? 'auto' : 'smooth',
    })
  }, [])

  const handleExploreSystem = useCallback(() => {
    handleNavigate('system')
  }, [handleNavigate])

  return (
    <div className="landing-shell sswh-experience min-h-screen flex flex-col font-sans selection:bg-[#87CEEB] selection:text-[#1b3030]">
      <LandingNav
        onExploreSystem={handleExploreSystem}
        onNavigate={handleNavigate}
        activeStage={activeStage}
      />

      <main className="landing-main flex-1">
        {/* Section 1 — Hero */}
        <HeroSection
          onExploreSystem={handleExploreSystem}
          onAboutClick={() => handleNavigate('about-sswh')}
        />

        {/* Section 2 — The Water Problem */}
        <WaterProblemSection />

        {/* Section 3 — Introducing SSWH */}
        <IntroducingSSWHSection onExploreSystem={handleExploreSystem} />

        {/* Section 4 — Existing Interactive 3D System Experience (untouched internal model & animation) */}
        <Suspense
          fallback={
            <StaticLandingPoster
              onGetStarted={() => handleNavigate('cta')}
              onExplore={handleExploreSystem}
            />
          }
        >
          <LandingJourney
            embedded
            onGetStarted={() => handleNavigate('cta')}
            onStageChange={setActiveStage}
            onControllerReady={handleControllerReady}
          />
        </Suspense>

        {/* Section 5 — How It Works */}
        <HowItWorksSection />

        {/* Section 6 — Key Features */}
        <KeyFeaturesSection />

        {/* Section 7 — Applications, Impact & Team */}
        <ApplicationsImpactSection />
        <MentorsSection />
        <TeamSection />

        {/* Section 8 — Final Call to Action */}
        <section
          id="cta"
          className="landing-final-cta landing-section-anchor relative z-10 overflow-hidden"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#87CEEB]">
              07 · COLLABORATE &amp; EXPLORE
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#F5F5DC] font-normal tracking-tight mb-6">
              {existingCopy.finalCta.heading}
            </h2>

            <p className="font-serif text-[#d7e6e6] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Explore the interactive building walkthrough, learn more about our water-management architecture, or connect with the SSWH team to discuss deployment and collaboration.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleExploreSystem}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#87CEEB] hover:bg-[#ADD8E6] text-[#192d2d] text-xs font-bold tracking-[0.12em] uppercase rounded-sm transition-colors cursor-pointer"
                id="cta-explore-system-btn"
              >
                <span>Explore the System</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="mailto:sswh.pvt.ltd@gmail.com"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#ADD8E6]/45 bg-[#243e3e] hover:border-[#87CEEB] hover:text-[#87CEEB] text-[#F5F5DC] font-mono text-xs font-semibold tracking-[0.12em] uppercase rounded-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-[#87CEEB]" aria-hidden="true" />
                <span>Contact Team</span>
              </a>

              <a
                href="https://sswh-dashboard.vercel.app/"
                className="inline-flex items-center gap-2 px-6 py-4 text-[#ADD8E6] hover:text-[#87CEEB] font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <span>SCADA Portal</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Section 9 — Footer */}
      <LandingFooter onNavigate={handleNavigate} />
    </div>
  )
}
