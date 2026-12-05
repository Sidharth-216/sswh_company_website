import type { FocusId } from '@/experience/scene/focus'

export type Point3 = readonly [number, number, number]

export type PipeNetworkKind =
  | 'raw'
  | 'filtered'
  | 'drinking'
  | 'wastewater'
  | 'reuse'
  | 'iot'

export interface PipeLegendEntry {
  kind: PipeNetworkKind
  label: string
  color: string
  cue: string
}

export const pipeLegend: readonly PipeLegendEntry[] = [
  {
    kind: 'raw',
    label: 'Raw water',
    color: '#86CEFA',
    cue: 'Rain, borewell & municipal intake → T1',
  },
  {
    kind: 'filtered',
    label: 'Filtered water',
    color: '#5494DA',
    cue: 'T1 → filters → T2 & daily-use riser',
  },
  {
    kind: 'drinking',
    label: 'Drinking line',
    color: '#1F5FA6',
    cue: 'Deep blue + white core · UV + pH/TDS → kitchen taps',
  },
  {
    kind: 'wastewater',
    label: 'Wastewater',
    color: '#9A6A3A',
    cue: 'Thicker matte pipes · separate kitchen & bath stacks',
  },
  {
    kind: 'reuse',
    label: 'Treated reuse water',
    color: '#3E9B5F',
    cue: 'Non-potable only · gardening & car-wash bay',
  },
] as const

export interface PipeSegmentSpec {
  id: string
  kind: PipeNetworkKind
  focus: FocusId
  color: string
  particleColor?: string
  endParticleColor?: string
  radius: number
  particleCount: number
  speed: number
  hasWhiteCore?: boolean
  activeStages: readonly number[]
  points: readonly Point3[]
}

export const pipeSegments: readonly PipeSegmentSpec[] = [
  // Stage 1: Roof gutter downpipe -> T1
  {
    id: 'roof-downpipe',
    kind: 'raw',
    focus: 'sources',
    color: '#86CEFA',
    radius: 0.075,
    particleCount: 44,
    speed: 0.34,
    activeStages: [1, 10],
    points: [
      [6.85, 16.38, 2.55],
      [6.85, 11.5, 2.55],
      [6.85, 4.2, 2.55],
      [6.4, 2.55, 2.4],
      [-0.6, 2.2, 1.4],
      [-1.5, 1.95, 0],
    ],
  },
  // Stage 1: Borewell + Pump 1 -> T1
  {
    id: 'borewell-inlet',
    kind: 'raw',
    focus: 'sources',
    color: '#86CEFA',
    radius: 0.065,
    particleCount: 22,
    speed: 0.38,
    activeStages: [1, 10],
    points: [
      [-4.0, 1.15, 1.0],
      [-3.1, 1.15, 1.0],
      [-2.4, 1.55, 0.45],
      [-1.85, 1.75, 0.1],
    ],
  },
  // Stage 1: Municipal supply -> T1
  {
    id: 'municipal-inlet',
    kind: 'raw',
    focus: 'sources',
    color: '#86CEFA',
    radius: 0.06,
    particleCount: 18,
    speed: 0.32,
    activeStages: [1, 10],
    points: [
      [-3.8, 0.72, -0.9],
      [-2.8, 0.85, -0.75],
      [-2.1, 1.45, -0.3],
      [-1.75, 1.65, -0.1],
    ],
  },
  // Stage 2 -> 3: T1 outlet -> Sand -> Charcoal -> Gravel filters -> Treated holding
  {
    id: 'raw-to-filters',
    kind: 'filtered',
    focus: 'filters',
    color: '#5494DA',
    particleColor: '#9DB7C4',
    endParticleColor: '#5494DA',
    radius: 0.068,
    particleCount: 38,
    speed: 0.24,
    activeStages: [2, 3, 10],
    points: [
      [-0.55, 0.75, 0],
      [-0.1, 0.75, 0],
      [0.25, 2.45, 0],
      [0.8, 2.55, 0],
      [1.3, 2.45, 0],
      [1.85, 2.55, 0],
      [2.35, 2.45, 0],
      [2.7, 1.2, 0],
    ],
  },
  // Stage 4: Pump 2 -> Vertical Riser -> Rooftop Tank T2
  {
    id: 'pump2-riser',
    kind: 'filtered',
    focus: 'pumping',
    color: '#5494DA',
    radius: 0.08,
    particleCount: 54,
    speed: 0.28,
    activeStages: [4, 10],
    points: [
      [2.7, 1.0, 0],
      [3.35, 0.75, 0],
      [4.05, 0.95, 0],
      [4.2, 4.5, -0.35],
      [4.2, 10.5, -0.35],
      [4.2, 16.5, -0.35],
      [3.45, 17.25, -0.1],
    ],
  },
  // Stage 5: T2 -> UV Chamber + Carbon Filter -> Drinking Riser -> Floor Kitchen Branches
  {
    id: 'drinking-riser',
    kind: 'drinking',
    focus: 'distribution',
    color: '#1F5FA6',
    particleColor: '#E0F4FF',
    radius: 0.052,
    particleCount: 52,
    speed: 0.26,
    hasWhiteCore: true,
    activeStages: [5, 6, 10],
    points: [
      [2.15, 17.0, 0.3],
      [1.45, 16.7, 0.65],
      [0.85, 16.6, 0.85],
      [1.25, 14.5, 0.75],
      [1.25, 9.5, 0.75],
      [1.25, 4.85, 0.75],
      [1.25, 1.6, 0.75],
    ],
  },
  // Stage 5 & 6: Drinking branch to Floor 2 kitchen sink tap
  {
    id: 'drinking-floor2-kitchen',
    kind: 'drinking',
    focus: 'household',
    color: '#1F5FA6',
    particleColor: '#E0F4FF',
    radius: 0.038,
    particleCount: 16,
    speed: 0.34,
    hasWhiteCore: true,
    activeStages: [5, 6, 10],
    points: [
      [1.25, 4.85, 0.75],
      [1.65, 4.85, -0.2],
      [2.05, 4.75, -1.04],
      [2.05, 4.55, -1.04],
    ],
  },
  // Stage 5: T2 -> Daily-Use Manifold -> Daily-Use Riser
  {
    id: 'daily-use-riser',
    kind: 'filtered',
    focus: 'distribution',
    color: '#5494DA',
    radius: 0.068,
    particleCount: 54,
    speed: 0.28,
    activeStages: [5, 6, 10],
    points: [
      [2.3, 16.65, -0.3],
      [1.95, 16.3, -0.35],
      [1.95, 14.2, -0.35],
      [1.95, 9.2, -0.35],
      [1.95, 5.25, -0.35],
      [1.95, 1.55, -0.35],
    ],
  },
  // Stage 6: Daily-Use branch to Floor 2 basin, shower, WC, washing machine
  {
    id: 'daily-use-floor2-bath',
    kind: 'filtered',
    focus: 'household',
    color: '#5494DA',
    radius: 0.044,
    particleCount: 28,
    speed: 0.3,
    activeStages: [5, 6, 10],
    points: [
      [1.95, 5.25, -0.35],
      [3.0, 5.25, -0.85],
      [3.62, 5.05, -1.02],
      [4.55, 5.65, -0.34],
      [5.42, 4.55, -0.83],
      [6.18, 4.35, -0.65],
    ],
  },
  // Stage 6 & 7: Kitchen & Bath wastewater drains -> Vertical stacks -> Collection Tank
  {
    id: 'wastewater-kitchen-stack',
    kind: 'wastewater',
    focus: 'wastewater',
    color: '#9A6A3A',
    radius: 0.072,
    particleCount: 30,
    speed: 0.19,
    activeStages: [6, 7, 10],
    points: [
      [2.05, 4.2, -0.84],
      [2.5, 3.65, 0.45],
      [4.45, 3.65, 1.25],
      [4.45, 1.0, 1.25],
      [4.95, 0.92, 3.1],
      [5.35, 0.92, 3.75],
    ],
  },
  {
    id: 'wastewater-bath-stack',
    kind: 'wastewater',
    focus: 'wastewater',
    color: '#9A6A3A',
    radius: 0.082,
    particleCount: 36,
    speed: 0.2,
    activeStages: [6, 7, 10],
    points: [
      [5.42, 3.95, -0.58],
      [5.45, 2.4, 0.45],
      [5.45, 0.95, 0.55],
      [5.45, 0.9, 2.3],
      [5.75, 0.9, 3.65],
    ],
  },
  // Stage 7 -> 8: Wastewater Tank -> Settling Chamber -> 1st & 2nd Filters -> pH -> Reuse Tank
  {
    id: 'wastewater-to-treatment',
    kind: 'wastewater',
    focus: 'treatment',
    color: '#9A6A3A',
    particleColor: '#9A6A3A',
    endParticleColor: '#7B9085',
    radius: 0.076,
    particleCount: 34,
    speed: 0.2,
    activeStages: [7, 8, 10],
    points: [
      [4.75, 0.72, 4.2],
      [3.1, 0.65, 3.2],
      [1.2, 0.7, -1.6],
      [-0.4, 0.95, -3.1],
      [-1.5, 1.05, -3.2],
    ],
  },
  {
    id: 'treatment-filters-line',
    kind: 'reuse',
    focus: 'treatment',
    color: '#5B8F6E',
    particleColor: '#8B9A9E',
    endParticleColor: '#3E9B5F',
    radius: 0.068,
    particleCount: 32,
    speed: 0.22,
    activeStages: [8, 10],
    points: [
      [-1.95, 1.05, -3.2],
      [-2.55, 2.35, -2.5],
      [-3.1, 2.4, -2.5],
      [-3.6, 2.35, -2.5],
      [-4.25, 1.45, -2.2],
      [-4.95, 1.2, -1.8],
    ],
  },
  // Stage 9: Reuse Tank -> Pump 3 -> Garden Irrigation & Car-Wash Bay
  {
    id: 'reuse-irrigation-main',
    kind: 'reuse',
    focus: 'reuse',
    color: '#3E9B5F',
    radius: 0.062,
    particleCount: 34,
    speed: 0.27,
    activeStages: [9, 10],
    points: [
      [-5.7, 0.45, -0.55],
      [-5.7, 0.45, 0.35],
      [-6.5, 0.28, 0.65],
      [-7.1, 0.22, -1.0],
      [-5.8, 0.22, -2.7],
    ],
  },
  {
    id: 'reuse-carwash-branch',
    kind: 'reuse',
    focus: 'reuse',
    color: '#3E9B5F',
    radius: 0.052,
    particleCount: 24,
    speed: 0.29,
    activeStages: [9, 10],
    points: [
      [-5.7, 0.45, 0.35],
      [-4.75, 0.32, 1.2],
      [-4.2, 0.32, 2.1],
      [-4.2, 2.25, 2.1],
      [-3.1, 2.25, 2.1],
    ],
  },
  // Stage 11: IoT Data Telemetry Conduit
  {
    id: 'iot-telemetry-bus',
    kind: 'iot',
    focus: 'iot',
    color: '#86CEFA',
    particleColor: '#FFFFFF',
    radius: 0.028,
    particleCount: 40,
    speed: 0.45,
    activeStages: [11],
    points: [
      [7.38, 1.0, 0.35],
      [7.38, 6.35, 0.35],
      [7.38, 12.2, 0.35],
      [7.38, 17.5, 0.35],
      [7.55, 18.6, 0.35],
    ],
  },
]
