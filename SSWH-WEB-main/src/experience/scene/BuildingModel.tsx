import { useMemo } from 'react'
import { getProceduralTextures } from '@/experience/models/textures'
import { isInteriorCutawayStage } from './focus'
import { FocusGlassMaterial, FocusMaterial } from './useFocusMaterial'

interface BuildingModelProps {
  activeStage: number
}

export function BuildingModel({ activeStage }: BuildingModelProps) {
  const textures = useMemo(() => getProceduralTextures(), [])
  const cutaway = isInteriorCutawayStage(activeStage)

  return (
    <group>
      {/* Concrete Plinth & Entrance Steps */}
      <mesh position={[3, 0.14, 0]} receiveShadow>
        <boxGeometry args={[8.8, 0.28, 5.8]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="building"
          color="#8f9ea8"
          map={textures.concrete}
          roughness={0.82}
        />
      </mesh>
      <mesh position={[3, 0.36, 0]} receiveShadow>
        <boxGeometry args={[8.2, 0.18, 5.3]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="building"
          color="#c5ced4"
          map={textures.concrete}
          roughness={0.74}
        />
      </mesh>

      {/* 5 Architectural Floors */}
      {Array.from({ length: 5 }, (_, floor) => {
        const baseY = 0.45 + floor * 3.1
        return (
          <group key={floor}>
            {/* Floor Ceiling Slab (castShadow off during cutaway so floors don't cast dark shadows onto pipes/fixtures) */}
            <mesh
              position={[3, baseY + 3.0, -0.15]}
              receiveShadow
              castShadow={!cutaway}
            >
              <boxGeometry args={[7.9, 0.2, 4.7]} />
              <FocusMaterial
                activeStage={activeStage}
                focus="building"
                color="#d8dde2"
                map={textures.concrete}
                roughness={0.68}
              />
            </mesh>

            {/* Rear Structural Wall */}
            <mesh position={[3, baseY + 1.5, -2.35]} receiveShadow>
              <boxGeometry args={[7.6, 2.84, 0.22]} />
              <FocusMaterial
                activeStage={activeStage}
                focus="building"
                color="#cfd6dc"
                map={textures.concrete}
                roughness={0.72}
              />
            </mesh>

            {/* Left & Right Side Walls */}
            {[-0.85, 6.85].map((wallX) => (
              <mesh key={wallX} position={[wallX, baseY + 1.5, -0.1]} receiveShadow>
                <boxGeometry args={[0.2, 2.84, 4.5]} />
                <FocusMaterial
                  activeStage={activeStage}
                  focus="building"
                  color="#c9d2d9"
                  map={textures.concrete}
                  roughness={0.72}
                />
              </mesh>
            ))}

            {/* Warm Interior Room Glow (only at Hero Stage 0 when front windows are closed) */}
            {!cutaway && (
              <mesh position={[3, baseY + 1.5, -0.6]}>
                <boxGeometry args={[7.1, 2.55, 3.1]} />
                <FocusMaterial
                  activeStage={activeStage}
                  focus="building"
                  color={floor % 2 === 0 ? '#3a4f63' : '#4a5a68'}
                  emissive={floor % 2 === 0 ? '#f6cf8a' : '#94c9eb'}
                  emissiveIntensity={0.34}
                  roughness={0.9}
                />
              </mesh>
            )}

            {/* Subtle Interior Partition & Floor Branch Accents on Floors 1, 3, 4, 5 during Cutaway */}
            {cutaway && floor !== 1 && (
              <group>
                <mesh position={[3, baseY + 0.08, -0.4]}>
                  <boxGeometry args={[7.1, 0.05, 3.5]} />
                  <FocusMaterial
                    activeStage={activeStage}
                    focus="building"
                    color="#c5d3df"
                    map={textures.tile}
                    roughness={0.55}
                  />
                </mesh>
                <mesh position={[2.8, baseY + 1.35, -1.0]}>
                  <boxGeometry args={[0.08, 2.55, 2.1]} />
                  <FocusMaterial
                    activeStage={activeStage}
                    focus="building"
                    color="#dce4ec"
                    roughness={0.74}
                  />
                </mesh>
              </group>
            )}

            {/* Structural Corner Columns */}
            {[-0.68, 6.68].map((colX) =>
              [-2.15, 2.05].map((colZ) => (
                <mesh
                  key={`${colX}-${colZ}`}
                  position={[colX, baseY + 1.5, colZ]}
                  receiveShadow
                >
                  <boxGeometry args={[0.24, 3.04, 0.24]} />
                  <FocusMaterial
                    activeStage={activeStage}
                    focus="building"
                    color="#e4e8ec"
                    map={textures.concrete}
                    roughness={0.62}
                  />
                </mesh>
              )),
            )}

            {/* Architectural Timber Louver Fins on East/West Bays */}
            {[-0.99, 6.99].map((finX) =>
              [-1.4, -0.7, 0, 0.7, 1.4].map((finZ) => (
                <mesh
                  key={`${finX}-${finZ}`}
                  position={[finX, baseY + 1.5, finZ]}
                >
                  <boxGeometry args={[0.06, 2.75, 0.12]} />
                  <FocusMaterial
                    activeStage={activeStage}
                    focus="building"
                    color="#9c6e46"
                    map={textures.timber}
                    roughness={0.7}
                  />
                </mesh>
              )),
            )}

            {/* Front Facade Windows & Balconies — ONLY rendered at Hero (Stage 0) so interior pipes & rooms are 100% unobstructed and shadow-free in every stage */}
            <group visible={!cutaway}>
              {/* Front Spandrel Apron */}
              <mesh position={[3, baseY + 0.44, 2.3]}>
                <boxGeometry args={[7.5, 0.65, 0.14]} />
                <FocusMaterial
                  activeStage={activeStage}
                  focus="front-facade"
                  color="#d2d9e0"
                  map={textures.concrete}
                  roughness={0.65}
                />
              </mesh>

              {/* 3 Panoramic Window Bays per Floor */}
              {[-0.05, 3, 6.05].map((winX) => (
                <group key={winX}>
                  <mesh position={[winX, baseY + 1.75, 2.3]}>
                    <boxGeometry args={[1.64, 1.88, 0.06]} />
                    <FocusGlassMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#7ec3ea"
                      emissive={floor % 2 === 0 ? '#f6ca82' : '#73b9ee'}
                      emissiveIntensity={0.22}
                    />
                  </mesh>
                  <mesh position={[winX - 0.84, baseY + 1.75, 2.33]}>
                    <boxGeometry args={[0.08, 1.96, 0.11]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#26394d"
                      metalness={0.55}
                      roughness={0.35}
                    />
                  </mesh>
                  <mesh position={[winX + 0.84, baseY + 1.75, 2.33]}>
                    <boxGeometry args={[0.08, 1.96, 0.11]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#26394d"
                      metalness={0.55}
                      roughness={0.35}
                    />
                  </mesh>
                  <mesh position={[winX, baseY + 1.75, 2.34]}>
                    <boxGeometry args={[0.045, 1.92, 0.1]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#4f6c86"
                      metalness={0.6}
                      roughness={0.3}
                    />
                  </mesh>
                  <mesh position={[winX, baseY + 2.71, 2.34]}>
                    <boxGeometry args={[1.74, 0.08, 0.12]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#e4e8ec"
                      roughness={0.5}
                    />
                  </mesh>
                </group>
              ))}

              {/* Cantilevered Balconies (Hero only so they never cast shadows into cutaway floors) */}
              {floor < 4 && (
                <group>
                  <mesh position={[3, baseY + 0.34, 2.86]}>
                    <boxGeometry args={[8.0, 0.13, 1.15]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#c5ced6"
                      map={textures.concrete}
                      roughness={0.68}
                    />
                  </mesh>
                  <mesh position={[3, baseY + 0.72, 3.38]}>
                    <boxGeometry args={[7.75, 0.62, 0.04]} />
                    <FocusGlassMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#86cefa"
                      emissive="#5494da"
                      emissiveIntensity={0.05}
                    />
                  </mesh>
                  <mesh position={[3, baseY + 1.06, 3.38]}>
                    <boxGeometry args={[7.82, 0.06, 0.08]} />
                    <FocusMaterial
                      activeStage={activeStage}
                      focus="front-facade"
                      color="#cad6df"
                      map={textures.brushedSteel}
                      metalness={0.78}
                      roughness={0.25}
                    />
                  </mesh>
                </group>
              )}
            </group>
          </group>
        )
      })}

      {/* Roof Slab & Parapet Walls */}
      <mesh position={[3, 16.06, 0]} receiveShadow>
        <boxGeometry args={[8.35, 0.24, 5.55]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="building"
          color="#d5dce2"
          map={textures.concrete}
          roughness={0.62}
        />
      </mesh>
      {/* Wet Roof Catchment Sheen Surface */}
      <mesh position={[3, 16.19, 0]} receiveShadow>
        <boxGeometry args={[7.9, 0.04, 5.05]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="sources"
          color={activeStage === 0 || activeStage === 1 ? '#5494da' : '#7b92a6'}
          metalness={0.35}
          roughness={activeStage === 0 || activeStage === 1 ? 0.14 : 0.45}
          emissive="#5494da"
          emissiveIntensity={activeStage === 1 ? 0.18 : 0.04}
        />
      </mesh>

      {/* Parapet Walls */}
      <mesh position={[3, 16.36, -2.65]}>
        <boxGeometry args={[8.3, 0.42, 0.18]} />
        <FocusMaterial activeStage={activeStage} focus="building" color="#dfe5ea" map={textures.concrete} />
      </mesh>
      <mesh position={[-1.08, 16.36, 0]}>
        <boxGeometry args={[0.18, 0.42, 5.45]} />
        <FocusMaterial activeStage={activeStage} focus="building" color="#dfe5ea" map={textures.concrete} />
      </mesh>
      <mesh position={[7.08, 16.36, 0]}>
        <boxGeometry args={[0.18, 0.42, 5.45]} />
        <FocusMaterial activeStage={activeStage} focus="building" color="#dfe5ea" map={textures.concrete} />
      </mesh>

      {/* Stainless Perimeter Gutters */}
      <mesh position={[3, 16.46, 2.66]}>
        <boxGeometry args={[7.85, 0.11, 0.18]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="sources"
          color="#73b9ee"
          map={textures.brushedSteel}
          metalness={0.7}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[-0.9, 16.46, 0]}>
        <boxGeometry args={[0.18, 0.11, 5.2]} />
        <FocusMaterial
          activeStage={activeStage}
          focus="sources"
          color="#73b9ee"
          map={textures.brushedSteel}
          metalness={0.7}
          roughness={0.22}
        />
      </mesh>

      {/* Optional Green-Roof Concept Layer */}
      {[1.15, 5.15].map((bedX, idx) => (
        <group key={bedX} position={[bedX, 16.25, -1.2]}>
          <mesh>
            <boxGeometry args={[2.1, 0.14, 1.75]} />
            <FocusMaterial
              activeStage={activeStage}
              focus="sources"
              color="#4f6356"
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <boxGeometry args={[1.95, 0.08, 1.6]} />
            <FocusMaterial
              activeStage={activeStage}
              focus={idx === 0 ? 'sources' : 'reuse'}
              color="#3e9b5f"
              map={textures.grass}
              roughness={0.86}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
