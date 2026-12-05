import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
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
}

export function LandingJourney({ onGetStarted }: LandingJourneyProps) {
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

  const jumpToAnchor = useCallback((anchor: string, immediate = false) => {
    const stageIndex = getStageIndexFromHash(`#${anchor}`)
    if (stageIndex >= 0) {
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
  }, [capabilities.reducedMotion])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    if (!section || !viewport) return

    const controller = createScrollController(section, viewport)
    controllerRef.current = controller

    const stageFromHash = getStageIndexFromHash(window.location.hash)
    if (stageFromHash > 0 || (stageFromHash === 0 && window.scrollY === 0)) {
      controller.jumpToStage(stageFromHash, {
        immediate: true,
        updateHash: false,
      })
    }

    const handleHashChange = () => {
      const stageIndex = getStageIndexFromHash(window.location.hash)
      if (stageIndex >= 0) {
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
  }, [])

  return (
    <>
      <LandingNav
        onGetStarted={onGetStarted}
        onNavigate={jumpToAnchor}
        activeStage={activeStage}
      />
      <section
        id="system"
        ref={sectionRef}
        className="sswh-journey"
        aria-label="Water journey"
      >
        <div
          ref={viewportRef}
          className="sswh-journey__viewport"
          id="home"
          data-testid="journey-viewport"
          data-active-stage={snapshot.activeStage}
          data-stage-change-count={snapshot.stageChangeCount}
          data-reduced-motion={capabilities.reducedMotion}
        >
          <SceneCanvas
            activeStage={activeStage}
            webgl={capabilities.webgl}
            reducedMotion={capabilities.reducedMotion}
            lowPower={capabilities.lowPower}
          />
          {activeStage === 11 && <IoTSensorDashboard />}
          <PipeLegend activeStage={activeStage} />
          <div
            className="sswh-journey__intro-backdrop"
            aria-hidden="true"
          />
          <div
            className={`sswh-journey__panel${activeStage === 0 ? ' sswh-journey__panel--hero' : ''}`}
          >
            {activeStage === 0 ? (
              <HeroSection
                onGetStarted={onGetStarted}
                onExploreClick={() => jumpToAnchor('stage-1')}
              />
            ) : (
              <StagePanel
                key={activeStage}
                stage={stages[activeStage]}
                onSelectStage={(nextIndex) =>
                  controllerRef.current?.jumpToStage(nextIndex)
                }
              />
            )}
          </div>
          <ProgressRail
            activeStage={activeStage}
            onSelect={(anchor) => jumpToAnchor(anchor)}
          />
          <div className="sswh-journey__scroll-cue" aria-hidden="true">
            SCROLL TO FOLLOW THE WATER
          </div>
        </div>
      </section>
    </>
  )
}
