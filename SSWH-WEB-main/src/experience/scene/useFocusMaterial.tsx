import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color,
  MathUtils,
  type MeshPhysicalMaterial,
  type MeshStandardMaterial,
  type Texture,
} from 'three'
import { type FocusId, getFocusTargetVisuals } from './focus'

const DIM_TARGET_COLOR = new Color('#1b2e3e')
const GLASS_MUTED_COLOR = new Color('#26425a')

interface RegisteredMaterial {
  material: MeshStandardMaterial | MeshPhysicalMaterial
  focus: FocusId
  baseColor: Color
  mutedColor: Color
  baseEmissive: Color
  emissiveIntensity: number
  isGlass: boolean
  isPipe: boolean
  depthWrite?: boolean
}

const registry = new Set<RegisteredMaterial>()
const workingColor = new Color()

/**
 * Single centralized per-frame animator for all focus-aware materials.
 * Eliminates hundreds of per-mesh useFrame subscriptions and avoids toggling
 * `transparent` (zero WebGL shader recompilation on stage transitions).
 */
export function FocusMaterialAnimator({ activeStage }: { activeStage: number }) {
  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 10)
    registry.forEach((entry) => {
      const mat = entry.material
      const target = getFocusTargetVisuals(activeStage, entry.focus, {
        isGlass: entry.isGlass,
        isPipe: entry.isPipe,
      })

      workingColor.copy(entry.baseColor).lerp(entry.mutedColor, target.dimMix)
      mat.color.lerp(workingColor, speed)

      if (entry.isGlass) {
        mat.opacity = MathUtils.lerp(mat.opacity, target.opacity, speed)
        mat.emissiveIntensity = MathUtils.lerp(
          mat.emissiveIntensity,
          target.opacity < 0.2 ? 0.02 : entry.emissiveIntensity,
          speed,
        )
      } else {
        mat.emissive.copy(entry.baseEmissive)
        mat.emissiveIntensity = MathUtils.lerp(
          mat.emissiveIntensity,
          entry.emissiveIntensity + target.emissiveBoost,
          speed,
        )
        mat.opacity = MathUtils.lerp(mat.opacity, target.opacity, speed)
        mat.depthWrite =
          entry.depthWrite !== undefined ? entry.depthWrite : target.opacity > 0.65
      }
    })
  })

  return null
}

export interface FocusMaterialProps {
  activeStage: number
  focus: FocusId
  color: string
  metalness?: number
  roughness?: number
  emissive?: string
  emissiveIntensity?: number
  map?: Texture | null
  isGlass?: boolean
  isPipe?: boolean
  depthWrite?: boolean
}

export function FocusMaterial({
  activeStage,
  focus,
  color,
  metalness = 0.15,
  roughness = 0.56,
  emissive,
  emissiveIntensity = 0,
  map = null,
  isGlass = false,
  isPipe = false,
  depthWrite,
}: FocusMaterialProps) {
  const matRef = useRef<MeshStandardMaterial>(null)
  const baseColor = useMemo(() => new Color(color), [color])
  const mutedColor = useMemo(
    () => new Color(color).lerp(DIM_TARGET_COLOR, 0.52),
    [color],
  )
  const baseEmissive = useMemo(
    () => new Color(emissive ?? color),
    [emissive, color],
  )

  useEffect(() => {
    const mat = matRef.current
    if (!mat) return
    const entry: RegisteredMaterial = {
      material: mat,
      focus,
      baseColor,
      mutedColor,
      baseEmissive,
      emissiveIntensity,
      isGlass,
      isPipe,
      depthWrite,
    }
    registry.add(entry)
    return () => {
      registry.delete(entry)
    }
  }, [focus, baseColor, mutedColor, baseEmissive, emissiveIntensity, isGlass, isPipe, depthWrite])

  const initial = getFocusTargetVisuals(activeStage, focus, {
    isGlass,
    isPipe,
  })

  return (
    <meshStandardMaterial
      ref={matRef}
      color={color}
      map={map}
      emissive={emissive ?? color}
      emissiveIntensity={emissiveIntensity + initial.emissiveBoost}
      metalness={metalness}
      roughness={roughness}
      transparent
      opacity={initial.opacity}
      depthWrite={depthWrite !== undefined ? depthWrite : initial.opacity > 0.65}
    />
  )
}

export interface FocusGlassMaterialProps {
  activeStage: number
  focus?: FocusId
  color?: string
  emissive?: string
  emissiveIntensity?: number
}

export function FocusGlassMaterial({
  activeStage,
  focus = 'front-facade',
  color = '#7ebce3',
  emissive = '#f2c886',
  emissiveIntensity = 0.14,
}: FocusGlassMaterialProps) {
  const matRef = useRef<MeshPhysicalMaterial>(null)
  const baseColor = useMemo(() => new Color(color), [color])
  const mutedColor = useMemo(
    () => new Color(color).lerp(GLASS_MUTED_COLOR, 0.45),
    [color],
  )
  const baseEmissive = useMemo(() => new Color(emissive), [emissive])

  useEffect(() => {
    const mat = matRef.current
    if (!mat) return
    const entry: RegisteredMaterial = {
      material: mat,
      focus,
      baseColor,
      mutedColor,
      baseEmissive,
      emissiveIntensity,
      isGlass: true,
      isPipe: false,
      depthWrite: false,
    }
    registry.add(entry)
    return () => {
      registry.delete(entry)
    }
  }, [focus, baseColor, mutedColor, baseEmissive, emissiveIntensity])

  const initial = getFocusTargetVisuals(activeStage, focus, { isGlass: true })

  return (
    <meshPhysicalMaterial
      ref={matRef}
      color={color}
      emissive={emissive}
      emissiveIntensity={initial.opacity < 0.2 ? 0.02 : emissiveIntensity}
      roughness={0.14}
      metalness={0.22}
      clearcoat={0.9}
      clearcoatRoughness={0.12}
      reflectivity={0.85}
      transparent
      opacity={initial.opacity}
      depthWrite={false}
    />
  )
}
