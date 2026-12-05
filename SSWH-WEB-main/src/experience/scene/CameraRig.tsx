import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { MathUtils, Vector3 } from 'three'
import { getProgress } from '@/experience/state/progressStore'
import {
  sampleCameraLookTarget,
  sampleCameraPose,
} from './cameraKeyframes'

export function CameraRig({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const { size } = useThree()
  const initializedRef = useRef(false)
  const poseRef = useRef({
    position: new Vector3(),
    target: new Vector3(),
    lookTarget: new Vector3(),
    direction: new Vector3(),
    right: new Vector3(),
  })

  useFrame(({ camera }, delta) => {
    const pose = poseRef.current
    const progress = getProgress()
    sampleCameraPose(progress, pose.position, pose.target)

    // Subtle ±2° idle orbit drift on Hero (Stage 0) when motion is allowed
    if (!reducedMotion && progress < 0.01) {
      const elapsed = performance.now() * 0.00035
      const driftWeight = 1 - MathUtils.smoothstep(progress, 0, 0.01)
      const angle = Math.sin(elapsed) * MathUtils.degToRad(2.2) * driftWeight
      const offsetX = pose.position.x - pose.target.x
      const offsetZ = pose.position.z - pose.target.z
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      pose.position.x = pose.target.x + offsetX * cos - offsetZ * sin
      pose.position.z = pose.target.z + offsetX * sin + offsetZ * cos
    }

    const viewportWidth =
      typeof window !== 'undefined' ? window.innerWidth : size.width
    const isStackedViewport = viewportWidth < 1024

    if (isStackedViewport) {
      // On mobile & tablet, the 3D scene occupies its own dedicated upper frame
      // with phase details below it — pull back slightly and center the model.
      const distanceScale = viewportWidth < 768 ? 1.38 : 1.18
      pose.position
        .sub(pose.target)
        .multiplyScalar(distanceScale)
        .add(pose.target)
    } else if (size.width < size.height * 0.8) {
      pose.position
        .sub(pose.target)
        .multiplyScalar(1.35)
        .add(pose.target)
    }

    if (!initializedRef.current || reducedMotion) {
      camera.position.copy(pose.position)
      initializedRef.current = true
    } else {
      const lerpFactor = Math.min(1, delta * 11)
      camera.position.lerp(pose.position, lerpFactor)
    }

    sampleCameraLookTarget(
      camera.position,
      pose.target,
      size.width / size.height,
      pose.lookTarget,
      pose.direction,
      pose.right,
      isStackedViewport ? 0 : 0.56,
    )
    camera.lookAt(pose.lookTarget)
  })

  return null
}
