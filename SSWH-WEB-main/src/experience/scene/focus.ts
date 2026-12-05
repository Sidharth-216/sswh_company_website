export const focusByStage = [
  'building',
  'sources',
  'raw-tank',
  'filters',
  'pumping',
  'distribution',
  'household',
  'wastewater',
  'treatment',
  'reuse',
  'building',
  'iot',
] as const

export type FocusId =
  | (typeof focusByStage)[number]
  | 'overhead-tank'
  | 'front-facade'
  | 'site'

export function getFocusForStage(stage: number): FocusId {
  return focusByStage[stage] ?? 'building'
}

export function isFocusHighlighted(stage: number, focus: FocusId): boolean {
  if (stage === 10) return true
  if (focus === 'site') return stage === 0 || stage === 10
  if (focus === 'front-facade') return stage === 0
  if (focus === 'overhead-tank') return stage === 4 || stage === 5
  return getFocusForStage(stage) === focus
}

export function isInteriorCutawayStage(stage: number): boolean {
  // From stage 1 onward, open the front architectural cross-section so
  // windows and front spandrels never obscure or cast shadows over internal pipes or rooms.
  return stage >= 1
}

export function getFocusTargetVisuals(
  stage: number,
  focus: FocusId,
  options: { isGlass?: boolean; isPipe?: boolean } = {},
): {
  visible: boolean
  opacity: number
  dimMix: number
  emissiveBoost: number
} {
  const highlighted = isFocusHighlighted(stage, focus)

  if (focus === 'front-facade') {
    if (stage === 0) {
      return {
        visible: true,
        opacity: options.isGlass ? 0.72 : 1,
        dimMix: 0,
        emissiveBoost: 0.08,
      }
    }
    return {
      visible: false,
      opacity: 0,
      dimMix: 0.45,
      emissiveBoost: 0,
    }
  }

  if (focus === 'building' || focus === 'site') {
    if (stage === 0 || stage === 10) {
      return {
        visible: true,
        opacity: options.isGlass ? 0.74 : 1,
        dimMix: 0,
        emissiveBoost: stage === 0 ? 0.06 : 0.04,
      }
    }
    return {
      visible: true,
      opacity: options.isGlass ? 0.42 : 0.88,
      dimMix: 0.34,
      emissiveBoost: 0,
    }
  }

  if (focus === 'iot') {
    if (stage === 11) {
      return {
        visible: true,
        opacity: 1,
        dimMix: 0,
        emissiveBoost: 0.38,
      }
    }
    if (stage === 10) {
      return {
        visible: true,
        opacity: 0.75,
        dimMix: 0.1,
        emissiveBoost: 0.14,
      }
    }
    return {
      visible: true,
      opacity: 0.35,
      dimMix: 0.48,
      emissiveBoost: 0,
    }
  }

  if (highlighted) {
    return {
      visible: true,
      opacity: 1,
      dimMix: 0,
      emissiveBoost: options.isPipe ? 0.3 : 0.18,
    }
  }

  if (stage === 7 && options.isPipe && (focus === 'distribution' || focus === 'pumping')) {
    return {
      visible: true,
      opacity: 0.2,
      dimMix: 0.6,
      emissiveBoost: 0,
    }
  }

  return {
    visible: true,
    opacity: stage === 0 ? 0.72 : 0.35,
    dimMix: stage === 0 ? 0.15 : 0.48,
    emissiveBoost: 0,
  }
}
