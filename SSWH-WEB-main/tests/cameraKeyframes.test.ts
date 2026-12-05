import { expect, test } from '@playwright/test'
import { PerspectiveCamera, Vector3 } from 'three'
import {
  cameraKeyframes,
  sampleCameraLookTarget,
  sampleCameraPose,
} from '../src/experience/scene/cameraKeyframes'

test('camera poses remain continuous across every scene transition', () => {
  for (const keyframe of cameraKeyframes.slice(1, -1)) {
    const beforePosition = new Vector3()
    const beforeTarget = new Vector3()
    const afterPosition = new Vector3()
    const afterTarget = new Vector3()

    sampleCameraPose(keyframe.progress - 0.00001, beforePosition, beforeTarget)
    sampleCameraPose(keyframe.progress + 0.00001, afterPosition, afterTarget)

    expect(beforePosition.distanceTo(afterPosition)).toBeLessThan(0.01)
    expect(beforeTarget.distanceTo(afterTarget)).toBeLessThan(0.01)
  }
})

test('landscape camera framing places the focus beside the copy panel', () => {
  const keyframe = cameraKeyframes[3]
  const cameraPosition = new Vector3(...keyframe.position)
  const focusTarget = new Vector3(...keyframe.target)

  for (const aspect of [1440 / 900, 1024 / 768]) {
    const camera = new PerspectiveCamera(42, aspect, 0.1, 100)
    const lookTarget = new Vector3()
    sampleCameraLookTarget(
      cameraPosition,
      focusTarget,
      aspect,
      lookTarget,
      new Vector3(),
      new Vector3(),
    )
    camera.position.copy(cameraPosition)
    camera.lookAt(lookTarget)
    camera.updateMatrixWorld()

    const projectedX = focusTarget.clone().project(camera).x
    expect(projectedX).toBeGreaterThan(0.5)
    expect(projectedX).toBeLessThan(1)
  }
})

test('water-sources framing focuses the roof and crops out the lower floors', () => {
  const cameraPosition = new Vector3()
  const focusTarget = new Vector3()

  sampleCameraPose(0.105, cameraPosition, focusTarget)
  expect(focusTarget.y).toBeGreaterThan(15)

  for (const aspect of [1440 / 900, 1024 / 768]) {
    const camera = new PerspectiveCamera(42, aspect, 0.1, 100)
    const lookTarget = new Vector3()
    sampleCameraLookTarget(
      cameraPosition,
      focusTarget,
      aspect,
      lookTarget,
      new Vector3(),
      new Vector3(),
    )
    camera.position.copy(cameraPosition)
    camera.lookAt(lookTarget)
    camera.updateMatrixWorld()

    const rooftopCorners = [-1.25, 7.25].flatMap((x) =>
      [16.5, 18.3].flatMap((y) =>
        [-2.8, 2.8].map((z) => new Vector3(x, y, z).project(camera)),
      ),
    )
    const groundFloorBase = [-1.25, 7.25].flatMap((x) =>
      [-2.8, 2.8].map((z) => new Vector3(x, 0.45, z).project(camera)),
    )
    expect(Math.min(...rooftopCorners.map(({ x }) => x))).toBeGreaterThan(-1)
    expect(Math.max(...rooftopCorners.map(({ x }) => x))).toBeLessThan(1)
    expect(Math.min(...rooftopCorners.map(({ y }) => y))).toBeGreaterThan(-1)
    expect(Math.max(...rooftopCorners.map(({ y }) => y))).toBeLessThan(1)
    expect(Math.min(...groundFloorBase.map(({ y }) => y))).toBeLessThan(-1)
  }
})

test('household, wastewater, and IoT stages frame their dedicated equipment', () => {
  const stages = [
    { progress: 0.535, target: new Vector3(3.7, 4.6, 0.35) },
    { progress: 0.615, target: new Vector3(5.8, 1.1, 4.65) },
    { progress: 0.94, target: new Vector3(7.55, 8.2, 0.35) },
  ]

  for (const stage of stages) {
    const cameraPosition = new Vector3()
    const focusTarget = new Vector3()
    sampleCameraPose(stage.progress, cameraPosition, focusTarget)
    expect(focusTarget.distanceTo(stage.target)).toBeLessThan(0.001)

    const aspect = 1440 / 836
    const camera = new PerspectiveCamera(42, aspect, 0.1, 100)
    const lookTarget = new Vector3()
    sampleCameraLookTarget(
      cameraPosition,
      focusTarget,
      aspect,
      lookTarget,
      new Vector3(),
      new Vector3(),
    )
    camera.position.copy(cameraPosition)
    camera.lookAt(lookTarget)
    camera.updateMatrixWorld()

    const projectedTarget = focusTarget.clone().project(camera)
    expect(projectedTarget.x).toBeGreaterThan(0.5)
    expect(projectedTarget.x).toBeLessThan(1)
    expect(Math.abs(projectedTarget.y)).toBeLessThan(0.25)
  }
})
