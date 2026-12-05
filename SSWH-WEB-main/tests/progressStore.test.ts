import { expect, test } from '@playwright/test'
import { stages } from '../src/content/stages'
import {
  getProgressSnapshot,
  setProgress,
  subscribeToProgress,
} from '../src/experience/state/progressStore'

test('active stage changes once per scene and ignores within-scene updates', () => {
  setProgress(1)
  let notifications = 0
  const unsubscribe = subscribeToProgress(() => {
    notifications += 1
  })
  const initialChangeCount = getProgressSnapshot().stageChangeCount

  setProgress(0)
  for (const stage of stages) {
    const midpoint = (stage.start + stage.end) / 2
    setProgress(midpoint)
    setProgress(midpoint + 0.001)
  }

  unsubscribe()
  expect(getProgressSnapshot().activeStage).toBe(stages.length - 1)
  expect(getProgressSnapshot().stageChangeCount - initialChangeCount).toBe(12)
  expect(notifications).toBe(12)
})
