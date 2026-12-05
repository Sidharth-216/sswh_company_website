import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  Color,
  InstancedMesh,
  MathUtils,
  Matrix4,
  type Mesh,
  Quaternion,
  Vector3,
} from 'three'
import { pipeSegments, type PipeSegmentSpec } from '@/content/pipes'
import { getProgress } from '@/experience/state/progressStore'
import { isFocusHighlighted, type FocusId } from '../focus'
import { FocusMaterial } from '../useFocusMaterial'

const UP_AXIS = new Vector3(0, 1, 0)

export function InstancedRain({
  activeStage,
  reducedMotion = false,
  count = 900,
}: {
  activeStage: number
  reducedMotion?: boolean
  count?: number
}) {
  const meshRef = useRef<InstancedMesh>(null)
  const splashRef = useRef<InstancedMesh>(null)
  const active = activeStage === 0 || activeStage === 1

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: -6.5 + ((i * 73.13) % 180) / 10,
        yOffset: ((i * 37.7) % 240) / 10,
        z: -5.5 + ((i * 53.7) % 120) / 10,
        speed: 11 + (i % 7) * 1.4,
      })),
    [count],
  )

  const splashSeeds = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        x: -0.6 + ((i * 31.7) % 72) / 10,
        z: -2.1 + ((i * 19.3) % 42) / 10,
        phase: (i * 0.37) % 1,
      })),
    [],
  )

  const dummyMatrix = useMemo(() => new Matrix4(), [])
  const pos = useMemo(() => new Vector3(), [])
  const quat = useMemo(() => new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.08), [])
  const scale = useMemo(() => new Vector3(1, 1, 1), [])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh) return
    mesh.visible = active
    if (!active) return

    const t = reducedMotion ? 0.4 : clock.getElapsedTime()
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      const y = 24 - ((s.yOffset + t * s.speed) % 23.5)
      pos.set(s.x - y * 0.04, y, s.z)
      scale.set(1, 0.8 + (i % 3) * 0.25, 1)
      dummyMatrix.compose(pos, quat, scale)
      mesh.setMatrixAt(i, dummyMatrix)
    }
    mesh.instanceMatrix.needsUpdate = true

    const splash = splashRef.current
    if (splash) {
      splash.visible = activeStage === 1 && !reducedMotion
      if (splash.visible) {
        const identity = new Quaternion()
        for (let i = 0; i < splashSeeds.length; i++) {
          const sp = splashSeeds[i]
          const cycle = (t * 2.1 + sp.phase) % 1
          const r = 0.25 + cycle * 1.15
          pos.set(sp.x, 16.22, sp.z)
          scale.set(r, 1, r)
          dummyMatrix.compose(pos, identity, scale)
          splash.setMatrixAt(i, dummyMatrix)
        }
        splash.instanceMatrix.needsUpdate = true
      }
    }
  })

  return (
    <group>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, count]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.011, 0.011, 0.55, 4]} />
        <meshBasicMaterial
          color="#9ad8fa"
          transparent
          opacity={activeStage === 0 ? 0.32 : 0.62}
          depthWrite={false}
        />
      </instancedMesh>
      <instancedMesh
        ref={splashRef}
        args={[undefined, undefined, 48]}
        frustumCulled={false}
      >
        <ringGeometry args={[0.06, 0.1, 14]} />
        <meshBasicMaterial
          color="#86cefa"
          transparent
          opacity={0.48}
          depthWrite={false}
          side={2}
        />
      </instancedMesh>
    </group>
  )
}

function PipeAndParticles({
  spec,
  activeStage,
  reducedMotion,
}: {
  spec: PipeSegmentSpec
  activeStage: number
  reducedMotion: boolean
}) {
  const curve = useMemo(
    () => new CatmullRomCurve3(spec.points.map((p) => new Vector3(...p))),
    [spec.points],
  )
  const particleRef = useRef<InstancedMesh>(null)
  const isFlowActive = spec.activeStages.includes(activeStage)

  const particlePositions = useMemo(() => {
    return Array.from({ length: spec.particleCount }, (_, i) => i / spec.particleCount)
  }, [spec.particleCount])

  const startCol = useMemo(
    () => new Color(spec.particleColor ?? spec.color),
    [spec.particleColor, spec.color],
  )
  const endCol = useMemo(
    () => new Color(spec.endParticleColor ?? spec.particleColor ?? spec.color),
    [spec.endParticleColor, spec.particleColor, spec.color],
  )
  const tmpColor = useMemo(() => new Color(), [])
  const tmpPoint = useMemo(() => new Vector3(), [])
  const tmpTangent = useMemo(() => new Vector3(), [])
  const tmpQuat = useMemo(() => new Quaternion(), [])
  const tmpScale = useMemo(() => new Vector3(), [])
  const tmpMat = useMemo(() => new Matrix4(), [])

  useFrame(({ clock }) => {
    const mesh = particleRef.current
    if (!mesh) return

    const showParticles = isFlowActive && (spec.kind !== 'iot' || activeStage === 11)
    mesh.visible = showParticles
    if (!showParticles) return

    const t = reducedMotion ? 0.25 : clock.getElapsedTime()
    const rate = activeStage === 10 ? spec.speed * 0.85 : spec.speed
    const particleRadius = spec.radius * 1.15

    for (let i = 0; i < particlePositions.length; i++) {
      const u = (particlePositions[i] + t * rate) % 1
      curve.getPointAt(u, tmpPoint)
      curve.getTangentAt(u, tmpTangent)
      tmpQuat.setFromUnitVectors(UP_AXIS, tmpTangent)
      tmpScale.set(particleRadius, particleRadius * 2.2, particleRadius)
      tmpMat.compose(tmpPoint, tmpQuat, tmpScale)
      mesh.setMatrixAt(i, tmpMat)

      if (spec.endParticleColor) {
        tmpColor.copy(startCol).lerp(endCol, u)
        mesh.setColorAt(i, tmpColor)
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor && spec.endParticleColor) {
      mesh.instanceColor.needsUpdate = true
    }
  })

  return (
    <group>
      {/* Main pipe jacket */}
      <mesh>
        <tubeGeometry args={[curve, Math.max(24, spec.points.length * 14), spec.radius, 12, false]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={spec.focus}
          color={spec.color}
          metalness={spec.kind === 'wastewater' ? 0.16 : 0.48}
          roughness={spec.kind === 'wastewater' ? 0.68 : 0.28}
          isPipe
        />
      </mesh>

      {/* Drinking line second visual cue: glowing white inner core */}
      {spec.hasWhiteCore && (
        <mesh>
          <tubeGeometry args={[curve, Math.max(24, spec.points.length * 14), spec.radius * 0.42, 8, false]} />
          <FocusMaterial
            activeStage={activeStage}
            focus={spec.focus}
            color="#f0f8ff"
            emissive="#cceaff"
            emissiveIntensity={0.35}
            metalness={0.1}
            roughness={0.2}
            isPipe
          />
        </mesh>
      )}

      {/* Animated instanced water flow capsules */}
      <instancedMesh
        ref={particleRef}
        args={[undefined, undefined, spec.particleCount]}
        frustumCulled={false}
      >
        <capsuleGeometry args={[1, 1.4, 4, 8]} />
        <meshBasicMaterial
          color={spec.endParticleColor ? '#ffffff' : (spec.particleColor ?? spec.color)}
          transparent
          opacity={activeStage === 10 ? 0.72 : 0.94}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  )
}

export function PipeAndFlowSystem({
  activeStage,
  reducedMotion = false,
}: {
  activeStage: number
  reducedMotion?: boolean
}) {
  return (
    <group>
      {pipeSegments.map((spec) => (
        <PipeAndParticles
          key={spec.id}
          spec={spec}
          activeStage={activeStage}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  )
}

export function AnimatedTankWater({
  position,
  radius,
  height,
  focus,
  activeStage,
  color = '#5494DA',
  minFill = 0.35,
  maxFill = 0.78,
  scrollStart,
  scrollEnd,
}: {
  position: readonly [number, number, number]
  radius: number
  height: number
  focus: FocusId
  activeStage: number
  color?: string
  minFill?: number
  maxFill?: number
  scrollStart?: number
  scrollEnd?: number
}) {
  const waterRef = useRef<Mesh>(null)
  const capRef = useRef<Mesh>(null)
  const highlighted = isFocusHighlighted(activeStage, focus)

  useFrame(({ clock }) => {
    const mesh = waterRef.current
    const cap = capRef.current
    if (!mesh || !cap) return

    let fill = (minFill + maxFill) * 0.5
    if (scrollStart !== undefined && scrollEnd !== undefined) {
      const p = getProgress()
      const local = MathUtils.clamp((p - scrollStart) / (scrollEnd - scrollStart), 0, 1)
      fill = MathUtils.lerp(minFill, maxFill, local)
    }

    const ripple = Math.sin(clock.getElapsedTime() * 2.4) * 0.012
    const waterHeight = Math.max(0.12, height * fill + ripple)
    const bottomY = position[1] - height * 0.46
    mesh.scale.set(radius * 0.9, waterHeight, radius * 0.9)
    mesh.position.set(position[0], bottomY + waterHeight * 0.5, position[2])

    cap.position.set(position[0], bottomY + waterHeight, position[2])
    cap.rotation.z = clock.getElapsedTime() * 0.45
  })

  return (
    <group>
      <mesh ref={waterRef}>
        <cylinderGeometry args={[1, 1, 1, 28]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={highlighted ? 0.22 : 0.05}
          roughness={0.14}
          metalness={0.05}
          clearcoat={0.85}
          transparent
          opacity={highlighted ? 0.78 : 0.28}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={capRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius * 0.12, radius * 0.88, 28]} />
        <meshBasicMaterial
          color="#a7e2ff"
          transparent
          opacity={highlighted ? 0.42 : 0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
