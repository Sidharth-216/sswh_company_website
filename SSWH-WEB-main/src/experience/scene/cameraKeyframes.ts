import { MathUtils, Vector3 } from 'three'

type Point3 = readonly [number, number, number]

interface CameraKeyframe {
  progress: number
  position: Point3
  target: Point3
}

const worldUp = new Vector3(0, 1, 0)

export const cameraKeyframes: readonly CameraKeyframe[] = [
  { progress: 0, position: [15, 16, 30], target: [2, 8, 0] },
  { progress: 0.005, position: [16, 21, 24], target: [3, 16.7, 0] },
  { progress: 0.14, position: [16, 21, 24], target: [3, 16.7, 0] },
  { progress: 0.15, position: [17, 12, 30], target: [3, 8, 0] },
  { progress: 0.21, position: [8, 4, 11], target: [1, 1.8, 0] },
  { progress: 0.3, position: [10, 4, 11], target: [3, 1.5, 0] },
  { progress: 0.38, position: [12, 20, 15], target: [3, 16.8, 0] },
  { progress: 0.49, position: [10, 10, 12], target: [3, 8, 0] },
  { progress: 0.535, position: [9, 8.5, 12], target: [3.7, 4.6, 0.35] },
  { progress: 0.58, position: [9, 4, 10], target: [3, 1.5, 0] },
  { progress: 0.615, position: [12, 5, 12], target: [5.8, 1.1, 4.65] },
  { progress: 0.65, position: [7, 4, 12], target: [-1, 1.5, -3] },
  { progress: 0.74, position: [10, 3.5, 15], target: [-4, 0.5, -1] },
  { progress: 0.82, position: [19, 16, 25], target: [0, 4, 0] },
  { progress: 0.88, position: [13, 13, 18], target: [3, 11, 0] },
  { progress: 0.94, position: [15, 9, 13], target: [7.55, 8.2, 0.35] },
  { progress: 1, position: [15, 9, 13], target: [7.55, 8.2, 0.35] },
]

export function sampleCameraPose(
  progress: number,
  position: Vector3,
  target: Vector3,
): void {
  const clampedProgress = MathUtils.clamp(progress, 0, 1)
  let nextIndex = cameraKeyframes.findIndex(
    (keyframe) => keyframe.progress >= clampedProgress,
  )

  if (nextIndex <= 0) nextIndex = 1
  if (nextIndex < 0) nextIndex = cameraKeyframes.length - 1

  const previous = cameraKeyframes[nextIndex - 1]
  const next = cameraKeyframes[nextIndex]
  const localProgress = MathUtils.clamp(
    (clampedProgress - previous.progress) /
      (next.progress - previous.progress),
    0,
    1,
  )
  const easedProgress = MathUtils.smoothstep(localProgress, 0, 1)

  position.set(
    MathUtils.lerp(previous.position[0], next.position[0], easedProgress),
    MathUtils.lerp(previous.position[1], next.position[1], easedProgress),
    MathUtils.lerp(previous.position[2], next.position[2], easedProgress),
  )
  target.set(
    MathUtils.lerp(previous.target[0], next.target[0], easedProgress),
    MathUtils.lerp(previous.target[1], next.target[1], easedProgress),
    MathUtils.lerp(previous.target[2], next.target[2], easedProgress),
  )
}

export function sampleCameraLookTarget(
  cameraPosition: Vector3,
  focusTarget: Vector3,
  aspect: number,
  output: Vector3,
  direction: Vector3,
  right: Vector3,
  horizontalShiftRatio = 0.56,
): void {
  output.copy(focusTarget)
  if (aspect < 0.8 || horizontalShiftRatio <= 0) return

  direction.subVectors(focusTarget, cameraPosition)
  right.crossVectors(direction, worldUp).normalize()
  const horizontalHalfExtent =
    direction.length() * Math.tan(MathUtils.degToRad(42) / 2) * aspect
  output.addScaledVector(right, -horizontalHalfExtent * horizontalShiftRatio)
}
