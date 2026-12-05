import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  getStageIndexForAnchor,
  introTransitionEndProgress,
  stages,
} from '@/content/stages'
import { setProgress } from '@/experience/state/progressStore'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export interface ScrollController {
  jumpToStage: (
    stageIndex: number,
    options?: { immediate?: boolean; updateHash?: boolean },
  ) => void
  destroy: () => void
}

export function createScrollController(
  section: HTMLElement,
  viewport: HTMLElement,
): ScrollController {
  const syncProgress = (progress: number) => {
    setProgress(progress)
    viewport.style.setProperty(
      '--journey-intro-opacity',
      String(
        Math.max(0, Math.min(1, 1 - progress / introTransitionEndProgress)),
      ),
    )
  }

  const trigger = ScrollTrigger.create({
    trigger: section,
    pin: viewport,
    start: 'top top',
    end: () =>
      `+=${window.innerHeight * (window.innerWidth < 768 ? 13.2 : 16.5)}`,
    invalidateOnRefresh: true,
    onUpdate: ({ progress }) => syncProgress(progress),
    onRefresh: ({ progress }) => syncProgress(progress),
  })

  const jumpToStage = (
    stageIndex: number,
    options: { immediate?: boolean; updateHash?: boolean } = {},
  ) => {
    const stage = stages[stageIndex]
    if (!stage) {
      throw new RangeError(`Unknown journey stage: ${stageIndex}`)
    }

    const progress = stageIndex === 0 ? 0 : (stage.start + stage.end) / 2
    const targetY = trigger.start + progress * (trigger.end - trigger.start)
    if (options.updateHash !== false) {
      window.history.pushState(null, '', `#${stage.anchor}`)
    }

    if (
      options.immediate ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.killTweensOf(window)
      ScrollTrigger.refresh()
      const refreshedTargetY =
        trigger.start + progress * (trigger.end - trigger.start)
      window.scrollTo({ top: refreshedTargetY, behavior: 'instant' as ScrollBehavior })
      ScrollTrigger.update()
      syncProgress(progress)
      return
    }

    gsap.to(window, {
      duration: 0.8,
      ease: 'power2.inOut',
      overwrite: 'auto',
      scrollTo: { y: targetY, autoKill: true },
    })
  }

  ScrollTrigger.refresh()
  ScrollTrigger.update()
  syncProgress(trigger.progress)

  return {
    jumpToStage,
    destroy: () => {
      gsap.killTweensOf(window)
      trigger.kill()
    },
  }
}

export function getStageIndexFromHash(hash: string): number {
  return getStageIndexForAnchor(hash.replace(/^#/, ''))
}
