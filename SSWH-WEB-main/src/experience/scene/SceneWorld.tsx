import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { type Group, MathUtils } from 'three'
import { introTransitionEndProgress } from '@/content/stages'
import { getProceduralTextures } from '@/experience/models/textures'
import { getProgress } from '@/experience/state/progressStore'
import { BuildingModel } from './BuildingModel'
import { EquipmentAndSite } from './EquipmentAndSite'
import { FocusMaterialAnimator } from './useFocusMaterial'
import { InstancedRain, PipeAndFlowSystem } from './water/WaterEffects'

interface SceneWorldProps {
  activeStage: number
  reducedMotion?: boolean
  lowPower?: boolean
}

export function SceneWorld({
  activeStage,
  reducedMotion = false,
  lowPower = false,
}: SceneWorldProps) {
  const textures = useMemo(() => getProceduralTextures(), [])
  const worldGroupRef = useRef<Group>(null)

  useFrame(() => {
    const worldGroup = worldGroupRef.current
    if (!worldGroup) return
    const progress = getProgress()
    const reveal = MathUtils.smoothstep(progress, 0, introTransitionEndProgress)
    const shouldShow = activeStage !== 0 || progress > 0.0005
    worldGroup.visible = shouldShow
    if (shouldShow) {
      worldGroup.scale.y = 0.9 + reveal * 0.1
      worldGroup.position.y = -0.45 * (1 - reveal)
    }
  })

  return (
    <>
      <FocusMaterialAnimator activeStage={activeStage} />
      {/* Dusk-to-early-evening Dark Teal & Sky Blue architectural lighting rig */}
      <hemisphereLight args={['#ADD8E6', '#213838', 1.5]} />
      <ambientLight intensity={0.45} color="#dceef5" />
      <directionalLight
        castShadow
        position={[18, 26, 20]}
        intensity={2.2}
        color="#F5F5DC"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={24}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0002}
      />
      {/* Sky Blue water rim light */}
      <directionalLight
        position={[-16, 12, -14]}
        intensity={0.95}
        color="#87CEEB"
      />
      {/* Warm beige architectural dusk fill + interior cutaway fill */}
      <pointLight
        position={[3.5, 8.5, 11]}
        intensity={1.35}
        distance={36}
        color="#F5F5DC"
      />
      <pointLight
        position={[3.5, 5.2, 5.2]}
        intensity={activeStage >= 1 ? 1.55 : 0.25}
        distance={16}
        color="#eef8fc"
      />

      <group ref={worldGroupRef} visible={activeStage !== 0}>
        {/* Ground Site Terrain & Concrete Yard Apron */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.02, 0]}
          receiveShadow
        >
          <planeGeometry args={[56, 40]} />
          <meshStandardMaterial
            color="#243c3c"
            roughness={0.92}
            metalness={0.05}
          />
        </mesh>
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[1.2, 0.0, 0.5]}
          receiveShadow
        >
          <planeGeometry args={[18, 12]} />
          <meshStandardMaterial
            color="#586a76"
            map={textures.concrete}
            roughness={0.86}
          />
        </mesh>

        <BuildingModel activeStage={activeStage} />
        <EquipmentAndSite activeStage={activeStage} reducedMotion={reducedMotion} />
        <PipeAndFlowSystem activeStage={activeStage} reducedMotion={reducedMotion} />
        <InstancedRain
          activeStage={activeStage}
          reducedMotion={reducedMotion}
          count={lowPower ? 260 : 950}
        />
      </group>
    </>
  )
}
