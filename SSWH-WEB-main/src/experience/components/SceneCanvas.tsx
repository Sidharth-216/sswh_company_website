import { useCallback, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace } from 'three'
import { CameraRig } from '../scene/CameraRig'
import { SceneWorld } from '../scene/SceneWorld'
import { getFocusForStage } from '../scene/focus'

interface SceneCanvasProps {
  activeStage: number
  webgl: boolean
  reducedMotion?: boolean
  lowPower?: boolean
}

export function SceneCanvas({
  activeStage,
  webgl,
  reducedMotion = false,
  lowPower = false,
}: SceneCanvasProps) {
  const [contextLost, setContextLost] = useState(false)

  const handleCreated = useCallback(
    ({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
      const canvas = gl.domElement
      canvas.addEventListener(
        'webglcontextlost',
        (event) => {
          event.preventDefault()
          setContextLost(true)
        },
        false,
      )
      canvas.addEventListener(
        'webglcontextrestored',
        () => {
          setContextLost(false)
        },
        false,
      )
    },
    [],
  )

  if (!webgl || contextLost) {
    return (
      <div
        className="sswh-scene sswh-scene--static"
        data-testid="scene-static-fallback"
        data-focus={getFocusForStage(activeStage)}
        aria-hidden="true"
      >
        <div className="sswh-scene__building">
          {Array.from({ length: 5 }, (_, floor) => (
            <div className="sswh-scene__floor" key={floor}>
              <span />
              <span />
              <span />
            </div>
          ))}
          <div className="sswh-scene__downpipe" />
        </div>
        <div className="sswh-scene__waterline" />
        {contextLost && (
          <button
            type="button"
            className="sswh-scene__retry"
            onClick={() => setContextLost(false)}
          >
            Reload 3D View
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      className="sswh-scene"
      data-testid="scene-canvas"
      data-focus={getFocusForStage(activeStage)}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [15, 16, 30], fov: 42, near: 0.1, far: 140 }}
        dpr={lowPower ? [1, 1.15] : [1, 1.5]}
        frameloop="always"
        shadows={lowPower ? false : { type: PCFShadowMap }}
        onCreated={handleCreated}
        gl={{
          alpha: false,
          antialias: !lowPower,
          powerPreference: lowPower ? 'low-power' : 'high-performance',
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: SRGBColorSpace,
        }}
      >
        <color attach="background" args={['#1a2f2f']} />
        <fog attach="fog" args={['#1a2f2f', 34, 82]} />
        <CameraRig reducedMotion={reducedMotion} />
        <SceneWorld
          activeStage={activeStage}
          reducedMotion={reducedMotion}
          lowPower={lowPower}
        />
      </Canvas>
    </div>
  )
}
