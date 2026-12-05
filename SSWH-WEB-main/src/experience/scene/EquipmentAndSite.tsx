import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { type Group, type Mesh } from 'three'
import { getProceduralTextures } from '@/experience/models/textures'
import { ApartmentInterior } from '@/experience/models/ApartmentInterior'
import { isFocusHighlighted, type FocusId } from './focus'
import { FocusGlassMaterial, FocusMaterial } from './useFocusMaterial'
import { AnimatedTankWater } from './water/WaterEffects'

interface EquipmentProps {
  activeStage: number
  reducedMotion?: boolean
}

function DetailedTank({
  position,
  radius,
  height,
  focus,
  activeStage,
  color,
  waterColor,
  minFill,
  maxFill,
  scrollStart,
  scrollEnd,
}: {
  position: readonly [number, number, number]
  radius: number
  height: number
  focus: FocusId
  activeStage: number
  color: string
  waterColor: string
  minFill?: number
  maxFill?: number
  scrollStart?: number
  scrollEnd?: number
}) {
  const [x, y, z] = position
  const textures = useMemo(() => getProceduralTextures(), [])
  return (
    <group>
      {/* Tank Shell (Cutaway open front window via outer + inner ring look) */}
      <mesh position={[x, y, z]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, height, 32, 1, false, Math.PI * 0.35, Math.PI * 1.55]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color={color}
          map={textures.brushedSteel}
          metalness={0.52}
          roughness={0.32}
        />
      </mesh>
      {/* Cutaway Front Viewing Glass */}
      <mesh position={[x, y, z]}>
        <cylinderGeometry args={[radius * 0.99, radius * 0.99, height * 0.96, 20, 1, true, -Math.PI * 0.1, Math.PI * 0.45]} />
        <FocusGlassMaterial
          activeStage={activeStage}
          focus={focus}
          color="#9ad8fa"
          emissive="#5494da"
          emissiveIntensity={0.08}
        />
      </mesh>
      {/* Top Lid & Inspection Hatch */}
      <mesh position={[x, y + height / 2 + 0.05, z]} castShadow>
        <cylinderGeometry args={[radius * 1.04, radius * 1.04, 0.1, 32]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#d5e0e8"
          metalness={0.6}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[x - radius * 0.35, y + height / 2 + 0.13, z + radius * 0.25]}>
        <cylinderGeometry args={[radius * 0.24, radius * 0.24, 0.08, 16]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#5494da"
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      {/* Base Concrete Plinth */}
      <mesh position={[x, y - height / 2 - 0.06, z]} receiveShadow>
        <cylinderGeometry args={[radius * 1.08, radius * 1.12, 0.14, 32]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#6d7c86"
          roughness={0.78}
        />
      </mesh>
      {/* Structural Reinforcement Hoops */}
      {[0.18, 0.42, 0.66, 0.88].map((f) => (
        <mesh
          key={f}
          position={[x, y - height / 2 + height * f, z]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius * 1.01, 0.028, 8, 32]} />
          <FocusMaterial
            activeStage={activeStage}
            focus={focus}
            color="#c5d3de"
            metalness={0.68}
            roughness={0.28}
          />
        </mesh>
      ))}
      {/* External Steel Ladder */}
      {[-0.14, 0.14].map((offset) => (
        <mesh
          key={offset}
          position={[x - radius * 1.05, y + 0.05, z + offset]}
        >
          <cylinderGeometry args={[0.018, 0.018, height * 1.04, 6]} />
          <FocusMaterial
            activeStage={activeStage}
            focus={focus}
            color="#b8c6d1"
            metalness={0.72}
            roughness={0.25}
          />
        </mesh>
      ))}
      {/* Ultrasonic Level Sensor on Lid */}
      <mesh position={[x + radius * 0.3, y + height / 2 + 0.18, z]}>
        <cylinderGeometry args={[0.07, 0.07, 0.18, 12]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#1f5fa6"
          emissive="#86cefa"
          emissiveIntensity={isFocusHighlighted(activeStage, focus) ? 0.55 : 0.1}
        />
      </mesh>

      {/* Animated Water Inside */}
      <AnimatedTankWater
        position={position}
        radius={radius}
        height={height}
        focus={focus}
        activeStage={activeStage}
        color={waterColor}
        minFill={minFill}
        maxFill={maxFill}
        scrollStart={scrollStart}
        scrollEnd={scrollEnd}
      />
    </group>
  )
}

function CutawayFilterVessel({
  x,
  z = 0,
  activeStage,
  focus = 'filters',
  mediaType,
}: {
  x: number
  z?: number
  activeStage: number
  focus?: FocusId
  mediaType: 'sand' | 'charcoal' | 'gravel' | 'uf'
}) {
  const textures = useMemo(() => getProceduralTextures(), [])
  const mediaColors: Record<typeof mediaType, readonly [string, string, string]> = {
    sand: ['#cfa96e', '#b99358', '#8d8b84'],
    charcoal: ['#2b3137', '#3f464d', '#73797f'],
    gravel: ['#8d938e', '#767c77', '#a6aca6'],
    uf: ['#9ad4f5', '#68add8', '#dcecf7'],
  }
  const [topCol, midCol, botCol] = mediaColors[mediaType]
  const topTex =
    mediaType === 'sand'
      ? textures.sand
      : mediaType === 'charcoal'
        ? textures.charcoal
        : mediaType === 'gravel'
          ? textures.gravel
          : null

  return (
    <group position={[x, 0, z]}>
      {/* Cutaway Pressure Vessel Body */}
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.42, 2.2, 28, 1, false, Math.PI * 0.32, Math.PI * 1.56]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#9cb2c2"
          map={textures.brushedSteel}
          metalness={0.62}
          roughness={0.28}
        />
      </mesh>
      {/* Front Viewing Window */}
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.415, 0.415, 2.1, 18, 1, true, -Math.PI * 0.12, Math.PI * 0.44]} />
        <FocusGlassMaterial
          activeStage={activeStage}
          focus={focus}
          color="#a7e2ff"
          emissive="#5494da"
          emissiveIntensity={0.06}
        />
      </mesh>
      {/* Stacked Visible Media Layers inside Cutaway */}
      <mesh position={[0, 1.95, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.62, 22]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color={topCol}
          map={topTex}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 1.32, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.6, 22]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color={midCol}
          map={textures.charcoal}
          roughness={0.86}
        />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.56, 22]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color={botCol}
          map={textures.gravel}
          roughness={0.88}
        />
      </mesh>
      {/* Top & Base Caps + Dial Gauge */}
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.12, 24]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#d6e2eb" metalness={0.68} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.46, 0.48, 0.16, 24]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#6b7e8c" metalness={0.55} />
      </mesh>
      <mesh position={[0, 2.15, 0.47]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.06, 16]} />
        <FocusMaterial activeStage={activeStage} focus={focus} color="#eaf4fc" metalness={0.4} />
      </mesh>
    </group>
  )
}

function SpinningPump({
  position,
  activeStage,
  focus,
  reducedMotion = false,
  scale = 1,
}: {
  position: readonly [number, number, number]
  activeStage: number
  focus: FocusId
  reducedMotion?: boolean
  scale?: number
}) {
  const shaftRef = useRef<Mesh>(null)
  const active = isFocusHighlighted(activeStage, focus)

  useFrame((_, delta) => {
    const shaft = shaftRef.current
    if (!shaft || reducedMotion) return
    if (active || activeStage === 10) {
      shaft.rotation.x += delta * 9
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* Motor Block with Cooling Fins */}
      <mesh position={[-0.28, 0.36, 0]} castShadow>
        <boxGeometry args={[0.85, 0.68, 0.72]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#2c4f73"
          metalness={0.55}
          roughness={0.34}
        />
      </mesh>
      {/* Volute Impeller Housing */}
      <mesh position={[0.38, 0.36, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.44, 24]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#5494da"
          metalness={0.66}
          roughness={0.28}
        />
      </mesh>
      {/* Spinning Impeller Shaft */}
      <mesh ref={shaftRef} position={[0.64, 0.36, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.24, 6]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#e5f2ff"
          emissive="#86cefa"
          emissiveIntensity={active ? 0.55 : 0.1}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      {/* Pressure Gauge */}
      <mesh position={[0.25, 0.85, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 18]} />
        <FocusMaterial
          activeStage={activeStage}
          focus={focus}
          color="#f4f8fb"
          emissive="#73b9ee"
          emissiveIntensity={active ? 0.35 : 0.05}
        />
      </mesh>
    </group>
  )
}

function IoTSystem({
  activeStage,
  reducedMotion = false,
}: {
  activeStage: number
  reducedMotion?: boolean
}) {
  const wifiRef1 = useRef<Mesh>(null)
  const wifiRef2 = useRef<Mesh>(null)
  const cloudRef = useRef<Group>(null)
  const isIoT = activeStage === 11 || activeStage === 10

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!reducedMotion && isIoT) {
      if (wifiRef1.current) {
        const s1 = 0.8 + ((t * 1.1) % 1) * 1.4
        wifiRef1.current.scale.setScalar(s1)
      }
      if (wifiRef2.current) {
        const s2 = 0.8 + ((t * 1.1 + 0.5) % 1) * 1.4
        wifiRef2.current.scale.setScalar(s2)
      }
      if (cloudRef.current) {
        cloudRef.current.position.y = 18.75 + Math.sin(t * 1.6) * 0.14
      }
    }
  })

  const sensorPinCoords: readonly [number, number, number][] = [
    [-1.5, 2.35, 0], // T1
    [1.3, 2.95, 0], // Filters
    [3.35, 1.55, 0], // Pump 2
    [3.0, 17.85, 0], // T2
    [0.85, 17.15, 0.85], // UV / Drinking line
    [5.8, 1.75, 4.65], // Wastewater tank
    [-4.25, 2.05, -2.2], // Treatment pH
    [-5.7, 1.75, -1.5], // Reuse tank
  ]

  return (
    <group>
      {/* ESP32 Control Box on East Utility Wall */}
      <mesh position={[7.48, 6.35, 0.35]} castShadow>
        <boxGeometry args={[0.85, 1.25, 0.52]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="iot"
          color="#13293d"
          metalness={0.5}
          roughness={0.34}
        />
      </mesh>
      {/* Glowing ESP32 OLED Panel */}
      <mesh position={[7.48, 6.52, 0.63]}>
        <boxGeometry args={[0.62, 0.44, 0.04]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="iot"
          color="#5494da"
          emissive="#86cefa"
          emissiveIntensity={activeStage === 11 ? 0.9 : 0.2}
        />
      </mesh>
      {/* Antenna */}
      <mesh position={[7.48, 7.28, 0.35]}>
        <cylinderGeometry args={[0.032, 0.032, 0.72, 8]} />
        <FocusMaterial activeStage={activeStage} focus="iot" color="#d4e4f2" metalness={0.8} />
      </mesh>

      {/* Sensor Node Boxes on Conduit */}
      {[3.4, 9.5, 14.8].map((h) => (
        <group key={h} position={[7.46, h, 0.35]}>
          <mesh>
            <boxGeometry args={[0.38, 0.48, 0.34]} />
            <FocusMaterial activeStage={activeStage} focus="iot" color="#2b4b66" metalness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.19]}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <FocusMaterial
              activeStage={activeStage}
              focus="iot"
              color="#86cefa"
              emissive="#86cefa"
              emissiveIntensity={activeStage === 11 ? 1.1 : 0.15}
            />
          </mesh>
        </group>
      ))}

      {/* 8 Sensor Pins + Wi-Fi Rings + Floating Cloud Gateway (Stage 11) */}
      {isIoT && (
        <group>
          {sensorPinCoords.map((pos, idx) => (
            <group key={idx} position={pos}>
              <mesh>
                <octahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial
                  color="#86cefa"
                  emissive="#5494da"
                  emissiveIntensity={1.2}
                />
              </mesh>
              <mesh position={[0, -0.22, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 0.35, 6]} />
                <meshBasicMaterial color="#86cefa" transparent opacity={0.7} />
              </mesh>
            </group>
          ))}

          {/* Expanding Wi-Fi Pulse Rings above ESP32 */}
          <mesh ref={wifiRef1} position={[7.48, 7.85, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.35, 0.42, 28]} />
            <meshBasicMaterial color="#86cefa" transparent opacity={0.7} side={2} />
          </mesh>
          <mesh ref={wifiRef2} position={[7.48, 7.85, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.35, 0.42, 28]} />
            <meshBasicMaterial color="#5494da" transparent opacity={0.5} side={2} />
          </mesh>

          {/* 3D Cloud Gateway Node */}
          <group ref={cloudRef} position={[7.55, 18.75, 0.35]}>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.55, 18, 14]} />
              <meshStandardMaterial color="#e8f4fc" emissive="#73b9ee" emissiveIntensity={0.45} roughness={0.25} />
            </mesh>
            <mesh position={[-0.45, -0.1, 0]}>
              <sphereGeometry args={[0.38, 16, 12]} />
              <meshStandardMaterial color="#e8f4fc" emissive="#73b9ee" emissiveIntensity={0.45} roughness={0.25} />
            </mesh>
            <mesh position={[0.45, -0.1, 0]}>
              <sphereGeometry args={[0.4, 16, 12]} />
              <meshStandardMaterial color="#e8f4fc" emissive="#73b9ee" emissiveIntensity={0.45} roughness={0.25} />
            </mesh>
          </group>
        </group>
      )}
    </group>
  )
}

export function EquipmentAndSite({
  activeStage,
  reducedMotion = false,
}: EquipmentProps) {
  const textures = useMemo(() => getProceduralTextures(), [])

  return (
    <group>
      {/* Stage 1: Borewell + Pump 1, Municipal Inlet, Rain-level Sensor */}
      <group>
        {/* Borewell Concrete Collar & Casing */}
        <mesh position={[-4.0, 0.45, 1.0]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 0.9, 20]} />
          <FocusMaterial activeStage={activeStage} focus="sources" color="#7899b2" metalness={0.55} />
        </mesh>
        <SpinningPump
          position={[-4.1, 0.9, 1.0]}
          activeStage={activeStage}
          focus="sources"
          reducedMotion={reducedMotion}
          scale={0.75}
        />
        {/* Municipal Inlet Valve Station */}
        <mesh position={[-3.8, 0.42, -0.9]} castShadow>
          <boxGeometry args={[0.78, 0.65, 0.72]} />
          <FocusMaterial activeStage={activeStage} focus="sources" color="#607b92" metalness={0.42} />
        </mesh>
        <mesh position={[-3.8, 0.92, -0.9]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.04, 8, 18]} />
          <FocusMaterial activeStage={activeStage} focus="sources" color="#5494da" metalness={0.6} />
        </mesh>
        {/* Rooftop Rain-Level Sensor */}
        <mesh position={[6.5, 16.55, 2.25]}>
          <boxGeometry args={[0.24, 0.32, 0.22]} />
          <FocusMaterial
            activeStage={activeStage}
            focus="sources"
            color="#1f5fa6"
            emissive="#86cefa"
            emissiveIntensity={activeStage === 1 ? 0.6 : 0.1}
          />
        </mesh>
      </group>

      {/* Stage 2: Cutaway Raw-Water Tank T1 (scroll-bound level 30% -> 75%) */}
      <DetailedTank
        position={[-1.5, 0.96, 0]}
        radius={1.05}
        height={1.82}
        focus="raw-tank"
        activeStage={activeStage}
        color="#87a1b5"
        waterColor="#73b9ee"
        minFill={0.3}
        maxFill={0.75}
        scrollStart={0.15}
        scrollEnd={0.21}
      />

      {/* Stage 3: 3 Cutaway Filter Vessels (Sand -> Charcoal -> Gravel) + Turbidity Sensor */}
      <CutawayFilterVessel x={0.25} activeStage={activeStage} mediaType="sand" />
      <CutawayFilterVessel x={1.3} activeStage={activeStage} mediaType="charcoal" />
      <CutawayFilterVessel x={2.35} activeStage={activeStage} mediaType="gravel" />
      {/* Turbidity Sensor Node at Filter Outlet */}
      <mesh position={[2.7, 1.38, 0.25]}>
        <boxGeometry args={[0.24, 0.26, 0.2]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="filters"
          color="#1f5fa6"
          emissive="#86cefa"
          emissiveIntensity={activeStage === 3 ? 0.65 : 0.1}
        />
      </mesh>

      {/* Stage 4: Pump 2 (spinning shaft) & Rooftop Tank T2 */}
      <SpinningPump
        position={[3.15, 0.22, 0]}
        activeStage={activeStage}
        focus="pumping"
        reducedMotion={reducedMotion}
      />
      <DetailedTank
        position={[3.0, 16.92, 0]}
        radius={1.06}
        height={1.35}
        focus="overhead-tank"
        activeStage={activeStage}
        color="#7f9eb5"
        waterColor="#5494da"
        minFill={0.38}
        maxFill={0.85}
        scrollStart={0.3}
        scrollEnd={0.38}
      />

      {/* Stage 5: UV Sterilization Chamber (Violet Glow) + Carbon Filter + pH/TDS */}
      <group position={[1.35, 16.65, 0.72]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.85, 20]} />
          <FocusGlassMaterial
            activeStage={activeStage}
            focus="distribution"
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={activeStage === 5 || activeStage === 10 ? 0.95 : 0.2}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.78, 12]} />
          <FocusMaterial
            activeStage={activeStage}
            focus="distribution"
            color="#c4b5fd"
            emissive="#8b5cf6"
            emissiveIntensity={activeStage === 5 || activeStage === 10 ? 1.4 : 0.15}
          />
        </mesh>
        {/* pH / TDS Sensor Block */}
        <mesh position={[-0.55, -0.05, 0.12]}>
          <boxGeometry args={[0.26, 0.24, 0.22]} />
          <FocusMaterial
            activeStage={activeStage}
            focus="distribution"
            color="#1f5fa6"
            emissive="#86cefa"
            emissiveIntensity={activeStage === 5 ? 0.6 : 0.1}
          />
        </mesh>
      </group>

      {/* Stage 6: Realistic Floor 2 Apartment Cutaway */}
      <ApartmentInterior activeStage={activeStage} reducedMotion={reducedMotion} />

      {/* Stage 7: Wastewater Collection Chamber (Cutaway Concrete Basin) */}
      <group position={[5.8, 0, 4.65]}>
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[2.5, 0.28, 2.2]} />
          <FocusMaterial activeStage={activeStage} focus="wastewater" color="#6f7975" map={textures.concrete} roughness={0.84} />
        </mesh>
        <mesh position={[-1.16, 0.78, 0]} castShadow>
          <boxGeometry args={[0.16, 1.12, 2.2]} />
          <FocusMaterial activeStage={activeStage} focus="wastewater" color="#96a09a" map={textures.concrete} />
        </mesh>
        <mesh position={[1.16, 0.78, 0]} castShadow>
          <boxGeometry args={[0.16, 1.12, 2.2]} />
          <FocusMaterial activeStage={activeStage} focus="wastewater" color="#96a09a" map={textures.concrete} />
        </mesh>
        <mesh position={[0, 0.78, -1.02]} castShadow>
          <boxGeometry args={[2.5, 1.12, 0.16]} />
          <FocusMaterial activeStage={activeStage} focus="wastewater" color="#96a09a" map={textures.concrete} />
        </mesh>
        <mesh position={[0, 0.78, 1.02]}>
          <boxGeometry args={[2.4, 1.06, 0.08]} />
          <FocusGlassMaterial activeStage={activeStage} focus="wastewater" color="#a58668" emissive="#9a6a3a" emissiveIntensity={0.08} />
        </mesh>
        {/* Murky Wastewater Volume */}
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[2.12, 0.55, 1.84]} />
          <FocusMaterial
            activeStage={activeStage}
            focus="wastewater"
            color="#7d5630"
            emissive="#9a6a3a"
            emissiveIntensity={activeStage === 7 ? 0.22 : 0.04}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Stage 8: Secondary Treatment (Settling Chamber + 1st Filter + 2nd UF Filter + Biofilter + pH) */}
      <group>
        {/* Settling Chamber with Visible Sludge Bed */}
        <mesh position={[-1.5, 0.65, -3.2]} castShadow>
          <boxGeometry args={[1.65, 1.15, 1.35]} />
          <FocusMaterial activeStage={activeStage} focus="treatment" color="#6c7a82" map={textures.concrete} />
        </mesh>
        <mesh position={[-1.5, 0.26, -3.2]}>
          <boxGeometry args={[1.45, 0.22, 1.15]} />
          <FocusMaterial activeStage={activeStage} focus="treatment" color="#4b3928" roughness={0.92} />
        </mesh>
        <CutawayFilterVessel x={-2.55} z={-2.5} activeStage={activeStage} focus="treatment" mediaType="charcoal" />
        <CutawayFilterVessel x={-3.6} z={-2.5} activeStage={activeStage} focus="treatment" mediaType="uf" />
        {/* Proposed Biofilter + pH Sensor */}
        <mesh position={[-4.25, 0.72, -2.2]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 1.1, 20]} />
          <FocusMaterial activeStage={activeStage} focus="treatment" color="#4e7d63" roughness={0.55} />
        </mesh>
      </group>

      {/* Stage 9: Reuse Tank + Pump 3 + Garden Trees + Car-Wash Bay */}
      <DetailedTank
        position={[-5.7, 0.72, -1.5]}
        radius={0.95}
        height={1.32}
        focus="reuse"
        activeStage={activeStage}
        color="#5f8f78"
        waterColor="#3e9b5f"
        minFill={0.55}
        maxFill={0.85}
      />
      <SpinningPump
        position={[-5.7, 0.16, -0.15]}
        activeStage={activeStage}
        focus="reuse"
        reducedMotion={reducedMotion}
        scale={0.68}
      />

      {/* Organic Multi-Tier Trees & Irrigated Garden Beds */}
      {[-1, 0, 1].map((row) =>
        [-1, 0, 1].map((col) => {
          const tx = -6.0 + col * 1.15
          const tz = -1.7 + row * 1.1
          if (Math.abs(tx + 5.7) < 0.9 && Math.abs(tz + 1.5) < 0.9) return null
          return (
            <group key={`${row}-${col}`} position={[tx, 0, tz]}>
              <mesh position={[0, 0.16, 0]} receiveShadow>
                <boxGeometry args={[0.92, 0.28, 0.85]} />
                <FocusMaterial
                  activeStage={activeStage}
                  focus="reuse"
                  color={activeStage === 9 ? '#3e9b5f' : '#2d6342'}
                  map={textures.grass}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[0, 0.78, 0]} castShadow>
                <cylinderGeometry args={[0.08, 0.12, 1.0, 8]} />
                <FocusMaterial activeStage={activeStage} focus="reuse" color="#6b4e38" roughness={0.9} />
              </mesh>
              <mesh position={[0, 1.48, 0]} castShadow>
                <dodecahedronGeometry args={[0.52, 1]} />
                <FocusMaterial activeStage={activeStage} focus="reuse" color="#3e9b5f" roughness={0.82} />
              </mesh>
              <mesh position={[0.18, 1.82, 0.1]} castShadow>
                <dodecahedronGeometry args={[0.36, 1]} />
                <FocusMaterial activeStage={activeStage} focus="reuse" color="#4cb470" roughness={0.82} />
              </mesh>
            </group>
          )
        }),
      )}

      {/* Car-Wash Bay (Figure 2) with Wheels & Wash Gantry */}
      <group position={[-3.65, 0, 2.25]}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[2.5, 0.14, 1.75]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#607382" map={textures.concrete} />
        </mesh>
        {/* Wash Arch */}
        <mesh position={[0, 1.15, 0.65]}>
          <boxGeometry args={[0.1, 2.1, 0.1]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#3e9b5f" metalness={0.65} />
        </mesh>
        <mesh position={[0, 1.15, -0.65]}>
          <boxGeometry args={[0.1, 2.1, 0.1]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#3e9b5f" metalness={0.65} />
        </mesh>
        <mesh position={[0, 2.18, 0]}>
          <boxGeometry args={[0.14, 0.12, 1.45]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#3e9b5f" metalness={0.65} />
        </mesh>
        {/* Car Lower Chassis & Cabin */}
        <mesh position={[0.1, 0.44, 0]}>
          <boxGeometry args={[1.65, 0.38, 0.86]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#d4e2ee" metalness={0.62} roughness={0.22} />
        </mesh>
        <mesh position={[0.02, 0.76, 0]}>
          <boxGeometry args={[0.92, 0.3, 0.74]} />
          <FocusMaterial activeStage={activeStage} focus="reuse" color="#2d4760" metalness={0.45} roughness={0.18} />
        </mesh>
        {/* 4 Wheels */}
        {[-0.48, 0.56].map((wx) =>
          [-0.44, 0.44].map((wz) => (
            <mesh key={`${wx}-${wz}`} position={[wx, 0.27, wz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.1, 16]} />
              <FocusMaterial activeStage={activeStage} focus="reuse" color="#1e293b" roughness={0.8} />
            </mesh>
          )),
        )}
      </group>

      {/* Stage 11: IoT System */}
      <IoTSystem activeStage={activeStage} reducedMotion={reducedMotion} />
    </group>
  )
}
