import { getStageIndexAtProgress } from '@/content/stages'

export interface ProgressSnapshot {
  activeStage: number
  stageChangeCount: number
}

let progress = 0
let snapshot: ProgressSnapshot = {
  activeStage: -1,
  stageChangeCount: 0,
}

const listeners = new Set<() => void>()

export function getProgress(): number {
  return progress
}

export function getProgressSnapshot(): ProgressSnapshot {
  return snapshot
}

export function subscribeToProgress(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setProgress(nextProgress: number): void {
  progress = Math.max(0, Math.min(1, nextProgress))
  const activeStage = getStageIndexAtProgress(progress)

  if (activeStage === snapshot.activeStage) return

  snapshot = {
    activeStage,
    stageChangeCount: snapshot.stageChangeCount + 1,
  }
  listeners.forEach((listener) => listener())
}
