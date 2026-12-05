import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { ArrowDown } from 'lucide-react'
import { stages } from '@/content/stages'
import { LandingNav } from '@/components/landing/LandingNav'
import { HeroSection } from '@/components/landing/HeroSection'
import { detectExperienceCapabilities } from './capabilities'
import { ProgressRail } from './components/ProgressRail'
import { PipeLegend } from './components/PipeLegend'
import { SceneCanvas } from './components/SceneCanvas'
import { StagePanel } from './components/StagePanel'
import { IoTSensorDashboard } from './components/IoTSensorDashboard'
import { createScrollController, getStageIndexFromHash } from './scroll/ScrollController'
import {
  getProgressSnapshot,
  subscribeToProgress,
} from './state/progressStore'
import './experience.css'

interface LandingJourneyProps {
  onGetStarted: () => void
  embedded?: boolean
  onStageChange?: (stage: number) => void
  onControllerReady?: (
    jumpToStage: (
      stageIndex: number,
      options?: { immediate?: boolean; updateHash?: boolean },
    ) => void,
  ) => void
}

export function LandingJourney({
  onGetStarted,
  embedded = false,
  onStageChange,
  onControllerReady,
}: LandingJourneyProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<ReturnType<typeof createScrollController> | null>(
    null,
  )
  const capabilities = useState(detectExperienceCapabilities)[0]
  const snapshot = useSyncExternalStore(
    subscribeToProgress,
    getProgressSnapshot,
    getProgressSnapshot,
  )
  const activeStage = Math.max(snapshot.activeStage, 0)

  useEffect(() => {
    onStageChange?.(activeStage)
  }, [activeStage, onStageChange])

  const jumpToAnchor = useCallback((anchor: string, immediate = false) => {
    const stageIndex = getStageIndexFromHash(`#${anchor}`)
    if (stageIndex > 0 || (!embedded && stageIndex === 0)) {
      controllerRef.current?.jumpToStage(stageIndex, { immediate })
      return
    }

    if (anchor === 'system') {
      controllerRef.current?.jumpToStage(1, { immediate })
      return
    }

    const target = document.getElementById(anchor)
    if (!target) return

    window.history.pushState(null, '', `#${anchor}`)
    target.scrollIntoView({
      behavior: capabilities.reducedMotion ? 'instant' : 'smooth',
    })
  }, [capabilities.reducedMotion, embedded])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    if (!section || !viewport) return

    const controller = createScrollController(section, viewport)
    controllerRef.current = controller
    onControllerReady?.(controller.jumpToStage)

    const stageFromHash = getStageIndexFromHash(window.location.hash)
    if (
      stageFromHash > 0 ||
      (!embedded && stageFromHash === 0 && window.scrollY === 0)
    ) {
      controller.jumpToStage(stageFromHash, {
        immediate: true,
        updateHash: false,
      })
    }

    const handleHashChange = () => {
      const stageIndex = getStageIndexFromHash(window.location.hash)
      if (stageIndex > 0 || (!embedded && stageIndex === 0)) {
        controller.jumpToStage(stageIndex, {
          immediate: true,
          updateHash: false,
        })
      }
    }
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      controllerRef.current = null
      controller.destroy()
    }
  }, [embedded, onControllerReady])

  return (
    <>
      {!embedded && (
        <LandingNav
          onExploreSystem={() => jumpToAnchor('stage-1')}
          onNavigate={jumpToAnchor}
          activeStage={activeStage}
        />
      )}
      <section
        id="system"
        ref={sectionRef}
        className="sswh-journey landing-section-anchor"
        aria-label="Water journey"
      >
        <div
          ref={viewportRef}
          className="sswh-journey__viewport"
          id={embedded ? 'system-viewport' : 'home'}
          data-testid="journey-viewport"
          data-active-stage={snapshot.activeStage}
          data-stage-active={activeStage > 0 ? 'true' : 'false'}
          data-stage-change-count={snapshot.stageChangeCount}
          data-reduced-motion={capabilities.reducedMotion}
        >
          <SceneCanvas
            activeStage={activeStage}
            webgl={capabilities.webgl}
            reducedMotion={capabilities.reducedMotion}
            lowPower={capabilities.lowPower}
          />
          <div
            className="sswh-journey__intro-backdrop"
            aria-hidden="true"
          />
          <div
            className={`sswh-journey__panel${activeStage === 0 ? ' sswh-journey__panel--hero' : ''}`}
          >
            {activeStage === 0 ? (
              embedded ? (
                <div className="sswh-journey__bridge">
                  <span className="sswh-journey__bridge-eyebrow">
                    03 · INTERACTIVE 3D SYSTEM
                  </span>
                  <h2>Follow water through the building.</h2>
                  <p>
                    Scroll through the interactive 3D architecture to inspect rainwater capture, storage, multi-stage filtration, dual household distribution, wastewater reclamation, and IoT monitoring.
                  </p>
                  <button
                    type="button"
                    className="sswh-journey__bridge-btn"
                    onClick={() => controllerRef.current?.jumpToStage(1)}
                  >
                    <span>Start 3D Walkthrough</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <HeroSection
                  onExploreSystem={() => jumpToAnchor('stage-1')}
                  onAboutClick={() => jumpToAnchor('about-sswh')}
                />
              )
            ) : (
              <div className="sswh-journey__panels-stack">
                <StagePanel
                  key={activeStage}
                  stage={stages[activeStage]}
                  onSelectStage={(nextIndex) =>
                    controllerRef.current?.jumpToStage(nextIndex)
                  }
                />
                {activeStage === 11 && <IoTSensorDashboard />}
                <PipeLegend activeStage={activeStage} />
              </div>
            )}
          </div>
          <ProgressRail
            activeStage={activeStage}
            onSelect={(anchor) => jumpToAnchor(anchor)}
          />
        </div>
      </section>
    </>
  )
}
