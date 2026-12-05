import { expect, test } from '@playwright/test'
import {
  getFocusTargetVisuals,
  isFocusHighlighted,
  isInteriorCutawayStage,
} from '../src/experience/scene/focus'

test('the overhead tank stays highlighted during pumping and distribution', () => {
  expect(isFocusHighlighted(4, 'overhead-tank')).toBe(true)
  expect(isFocusHighlighted(5, 'overhead-tank')).toBe(true)
  expect(isFocusHighlighted(5, 'pumping')).toBe(false)
})

test('front windows stay visible at hero and cut away across all journey stages so interior pipes and rooms are unobstructed', () => {
  expect(isInteriorCutawayStage(0)).toBe(false)
  const heroFacade = getFocusTargetVisuals(0, 'front-facade', { isGlass: true })
  expect(heroFacade.visible).toBe(true)
  expect(heroFacade.opacity).toBeGreaterThan(0.5)

  for (const stage of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
    expect(isInteriorCutawayStage(stage)).toBe(true)
    const facade = getFocusTargetVisuals(stage, 'front-facade', { isGlass: true })
    const shell = getFocusTargetVisuals(stage, 'building')
    expect(facade.visible).toBe(false)
    expect(shell.visible).toBe(true)
    expect(shell.opacity).toBeGreaterThanOrEqual(0.85)
  }

  // Non-focused equipment dims to 35% in context rather than disappearing
  const dimmedTank = getFocusTargetVisuals(3, 'raw-tank')
  expect(dimmedTank.visible).toBe(true)
  expect(dimmedTank.opacity).toBeCloseTo(0.35, 2)
})
