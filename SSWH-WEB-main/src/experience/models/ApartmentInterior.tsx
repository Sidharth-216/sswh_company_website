import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  InstancedMesh,
  Matrix4,
  type Mesh,
  Quaternion,
  Vector2,
  Vector3,
} from 'three'
import { getProceduralTextures } from './textures'
import { FocusGlassMaterial, FocusMaterial } from '../scene/useFocusMaterial'
import { isFocusHighlighted, type FocusId } from '../scene/focus'

const FLOOR_Y = 3.65

function GooseneckFaucet({
  position,
  activeStage,
  focus,
  color = '#d2e2ee',
}: {
  position: readonly [number, number, number]
  activeStage: number
  focus: FocusId
  color?: string
}) {
  const curve = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(0, 0, 0),
        new Vector3(0, 0.24, 0),
        new Vector3(0, 0.34, 0.09),
        new Vector3(0, 0.27, 0.16),
      ]),
    [],
  )
  return (
    <group position={position}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.032, 0.038, 0.04, 12]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color={color} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve, 16, 0.016, 8, false]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color={color} metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  )
}

function SculptedToilet({
  position,
  activeStage,
  focus,
}: {
  position: readonly [number, number, number]
  activeStage: number
  focus: FocusId
}) {
  const bowlPoints = useMemo(
    () => [
      new Vector2(0.0, 0.0),
      new Vector2(0.14, 0.0),
      new Vector2(0.15, 0.14),
      new Vector2(0.22, 0.34),
      new Vector2(0.24, 0.43),
      new Vector2(0.19, 0.44),
      new Vector2(0.16, 0.26),
      new Vector2(0.0, 0.24),
    ],
    [],
  )

  return (
    <group position={position}>
      {/* Sculpted Porcelain Pedestal & Bowl */}
      <mesh>
        <latheGeometry args={[bowlPoints, 24]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#f5f8fc" roughness={0.18} metalness={0.05} />
      </mesh>
      {/* Seat Rim */}
      <mesh position={[0, 0.44, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.195, 0.024, 10, 24]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#ffffff" roughness={0.16} />
      </mesh>
      {/* Dual-Flush Cistern Tank */}
      <mesh position={[0, 0.68, -0.25]}>
        <boxGeometry args={[0.44, 0.52, 0.22]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#eef3f8" roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.95, -0.25]}>
        <boxGeometry args={[0.47, 0.045, 0.24]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#ffffff" roughness={0.18} />
      </mesh>
      {/* Chrome Flush Button */}
      <mesh position={[0, 0.98, -0.25]}>
        <cylinderGeometry args={[0.032, 0.032, 0.02, 12]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#cddae5" metalness={0.85} roughness={0.18} />
      </mesh>
    </group>
  )
}

function ShowerSpray({
  activeStage,
  reducedMotion,
}: {
  activeStage: number
  reducedMotion?: boolean
}) {
  const meshRef = useRef<InstancedMesh>(null)
  const active = activeStage === 6 || activeStage === 10
  const count = 36

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i % 6) - 2.5) * 0.055,
        z: (Math.floor(i / 6) - 2.5) * 0.055,
        phase: (i * 0.29) % 1,
      })),
    [],
  )
  const dummy = useMemo(() => new Matrix4(), [])
  const pos = useMemo(() => new Vector3(), [])
  const quat = useMemo(() => new Quaternion(), [])
  const scale = useMemo(() => new Vector3(1, 1, 1), [])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh) return
    mesh.visible = active
    if (!active) return
    const t = reducedMotion ? 0.3 : clock.getElapsedTime()
    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      const fall = (t * 1.9 + s.phase) % 1
      const y = FLOOR_Y + 2.02 - fall * 1.85
      pos.set(4.55 + s.x, y, 0.08 + s.z)
      dummy.compose(pos, quat, scale)
      mesh.setMatrixAt(i, dummy)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <cylinderGeometry args={[0.006, 0.006, 0.14, 4]} />
      <meshBasicMaterial color="#9cdfff" transparent opacity={0.78} depthWrite={false} />
    </instancedMesh>
  )
}

export function ApartmentInterior({
  activeStage,
  reducedMotion = false,
}: {
  activeStage: number
  reducedMotion?: boolean
}) {
  const textures = useMemo(() => getProceduralTextures(), [])
  const focus: FocusId = 'household'
  const highlighted = isFocusHighlighted(activeStage, focus)
  const drumRef = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (drumRef.current && !reducedMotion && (activeStage === 6 || activeStage === 10)) {
      drumRef.current.rotation.z += delta * 5.5
    }
  })

  return (
    <group>
      {/* Kitchen Wood Plank Floor + Bathroom Ceramic Tile Floor */}
      <mesh position={[1.75, FLOOR_Y, 0.05]} receiveShadow>
        <boxGeometry args={[2.55, 0.05, 3.6]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#a88058"
          map={textures.timber}
          roughness={0.52}
        />
      </mesh>
      <mesh position={[4.85, FLOOR_Y, 0.05]} receiveShadow>
        <boxGeometry args={[3.65, 0.05, 3.6]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#dbe6f0"
          map={textures.tile}
          roughness={0.36}
        />
      </mesh>

      {/* Interior Partition Wall with Doorway Opening */}
      <mesh position={[2.95, FLOOR_Y + 1.25, -0.75]}>
        <boxGeometry args={[0.1, 2.45, 1.8]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#e2e8f0" roughness={0.68} />
      </mesh>
      <mesh position={[2.95, FLOOR_Y + 2.2, 0.65]}>
        <boxGeometry args={[0.1, 0.55, 1.0]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#e2e8f0" roughness={0.68} />
      </mesh>

      {/* ============ KITCHEN ZONE (x: 0.6 .. 2.75) ============ */}
      {/* Base Cabinets + Recessed Doors + Quartz Countertop */}
      <mesh position={[1.72, FLOOR_Y + 0.44, -0.85]}>
        <boxGeometry args={[2.1, 0.84, 0.68]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#2c445c" roughness={0.42} />
      </mesh>
      {[0.95, 1.48, 2.02, 2.5].map((dx) => (
        <mesh key={dx} position={[dx, FLOOR_Y + 0.46, -0.5]}>
          <boxGeometry args={[0.44, 0.68, 0.025]} />
          <FocusMaterial activeStage={activeStage} focus={focus} color="#3a5875" roughness={0.38} />
        </mesh>
      ))}
      <mesh position={[1.72, FLOOR_Y + 0.89, -0.84]}>
        <boxGeometry args={[2.18, 0.06, 0.74]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#f4f7fb" roughness={0.22} />
      </mesh>
      {/* Tiled Backsplash & Upper Wall Cabinets with Warm Under-Cabinet Strip */}
      <mesh position={[1.72, FLOOR_Y + 1.32, -1.16]}>
        <boxGeometry args={[2.12, 0.78, 0.04]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#d6e4f0" map={textures.tile} roughness={0.32} />
      </mesh>
      <mesh position={[1.72, FLOOR_Y + 1.98, -0.96]}>
        <boxGeometry args={[2.1, 0.62, 0.38]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#e8eef4" roughness={0.4} />
      </mesh>
      <mesh position={[1.72, FLOOR_Y + 1.66, -0.92]}>
        <boxGeometry args={[1.95, 0.02, 0.05]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#ffe9bf"
          emissive="#ffd68a"
          emissiveIntensity={highlighted ? 0.9 : 0.25}
        />
      </mesh>
      {/* Induction Cooktop & Glass Water Carafe */}
      <mesh position={[1.1, FLOOR_Y + 0.93, -0.84]}>
        <boxGeometry args={[0.58, 0.02, 0.44]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#162230" roughness={0.18} metalness={0.4} />
      </mesh>
      <mesh position={[2.45, FLOOR_Y + 1.03, -0.78]}>
        <cylinderGeometry args={[0.05, 0.065, 0.22, 14]} />
        <FocusGlassMaterial activeStage={activeStage} focus={focus} color="#86cefa" emissive="#5494da" emissiveIntensity={0.18} />
      </mesh>
      {/* Stainless Recessed Kitchen Sink + Drinking Water Gooseneck Tap */}
      <mesh position={[2.05, FLOOR_Y + 0.93, -0.84]}>
        <boxGeometry args={[0.58, 0.04, 0.46]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#b8c9d6" metalness={0.82} roughness={0.22} />
      </mesh>
      <GooseneckFaucet
        position={[2.05, FLOOR_Y + 0.94, -1.04]}
        activeStage={activeStage}
        focus={focus}
        color="#73b9ee"
      />

      {/* ============ BATHROOM ZONE (x: 3.15 .. 5.7) ============ */}
      {/* Floating Vanity + Oval Ceramic Basin + Chrome Mixer + Backlit Mirror */}
      <mesh position={[3.62, FLOOR_Y + 0.58, -0.84]}>
        <boxGeometry args={[0.92, 0.48, 0.56]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#8c6343" map={textures.timber} roughness={0.55} />
      </mesh>
      <mesh position={[3.62, FLOOR_Y + 0.85, -0.84]}>
        <boxGeometry args={[0.98, 0.06, 0.6]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#f5f8fc" roughness={0.2} />
      </mesh>
      <mesh position={[3.62, FLOOR_Y + 0.92, -0.82]} scale={[0.25, 0.075, 0.18]}>
        <sphereGeometry args={[1, 20, 14]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#ffffff" roughness={0.16} />
      </mesh>
      <GooseneckFaucet position={[3.62, FLOOR_Y + 0.9, -1.02]} activeStage={activeStage} focus={focus} />
      {/* Backlit Vanity Mirror */}
      <mesh position={[3.62, FLOOR_Y + 1.56, -1.14]}>
        <boxGeometry args={[0.76, 0.78, 0.03]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#dff2ff"
          emissive="#9cd8fa"
          emissiveIntensity={highlighted ? 0.45 : 0.12}
          roughness={0.15}
        />
      </mesh>

      {/* Walk-In Glass Shower Enclosure + Overhead Rain Showerhead */}
      <mesh position={[4.55, FLOOR_Y + 0.05, 0.08]}>
        <boxGeometry args={[0.95, 0.06, 0.95]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#b7c8d6" roughness={0.35} />
      </mesh>
      <mesh position={[4.1, FLOOR_Y + 1.08, 0.08]}>
        <boxGeometry args={[0.04, 2.05, 0.95]} />
        <FocusGlassMaterial activeStage={activeStage} focus={focus} color="#9ad8fa" emissive="#5494da" emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[4.55, FLOOR_Y + 1.08, -0.38]}>
        <boxGeometry args={[0.92, 2.05, 0.04]} />
        <FocusGlassMaterial activeStage={activeStage} focus={focus} color="#9ad8fa" emissive="#5494da" emissiveIntensity={0.08} />
      </mesh>
      {/* Shower Riser Chrome Bar & Square Rain Showerhead */}
      <mesh position={[4.55, FLOOR_Y + 1.45, -0.34]}>
        <cylinderGeometry args={[0.018, 0.018, 1.25, 10]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#d6e4ef" metalness={0.86} roughness={0.18} />
      </mesh>
      <mesh position={[4.55, FLOOR_Y + 2.05, 0.08]}>
        <boxGeometry args={[0.32, 0.03, 0.32]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#d6e4ef" metalness={0.86} roughness={0.18} />
      </mesh>
      <ShowerSpray activeStage={activeStage} reducedMotion={reducedMotion} />

      {/* Sculpted Porcelain WC */}
      <SculptedToilet position={[5.42, FLOOR_Y + 0.02, -0.58]} activeStage={activeStage} focus={focus} />

      {/* ============ LAUNDRY / UTILITY ZONE (x: 5.9 .. 6.6) ============ */}
      <group position={[6.18, FLOOR_Y + 0.47, -0.65]}>
        <mesh>
          <boxGeometry args={[0.68, 0.88, 0.64]} />
          <FocusMaterial activeStage={activeStage} focus={focus} color="#eef3f8" roughness={0.28} />
        </mesh>
        {/* Top Control Panel & Cyan Digital LED */}
        <mesh position={[0, 0.35, 0.325]}>
          <boxGeometry args={[0.62, 0.14, 0.02]} />
          <FocusMaterial activeStage={activeStage} focus={focus} color="#1e344a" roughness={0.3} />
        </mesh>
        <mesh position={[0.16, 0.35, 0.34]}>
          <boxGeometry args={[0.16, 0.06, 0.015]} />
          <FocusMaterial
            activeStage={activeStage}
            focus={focus}
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={highlighted ? 0.9 : 0.2}
          />
        </mesh>
        {/* Chrome Drum Bezel + Rotating Inner Drum */}
        <mesh position={[0, -0.04, 0.325]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.21, 0.028, 10, 24]} />
          <FocusMaterial activeStage={activeStage} focus={focus} color="#c5d4e0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh ref={drumRef} position={[0, -0.04, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.04, 10]} />
          <FocusMaterial activeStage={activeStage} focus={focus} color="#5494da" emissive="#73b9ee" emissiveIntensity={highlighted ? 0.3 : 0.05} />
        </mesh>
      </group>
    </group>
  )
}
