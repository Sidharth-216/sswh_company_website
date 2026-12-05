import { existingCopy } from './existingCopy'

export interface StageCopy {
  text: string
  isNew: boolean
}

export interface JourneyStage {
  index: number
  anchor: string
  number: string
  title: string
  titleIsNew: boolean
  start: number
  end: number
  copy: readonly StageCopy[]
  components: readonly StageCopy[]
  technicalDetails: readonly StageCopy[]
  showInRail: boolean
}

const existing = (text: string): StageCopy => ({ text, isNew: false })
const newCopy = (text: string): StageCopy => ({ text, isNew: true })

export const stages: readonly JourneyStage[] = [
  {
    index: 0,
    anchor: 'home',
    number: '00',
    title: existingCopy.hero.tagline,
    titleIsNew: false,
    start: 0,
    end: 0.005,
    copy: [existing(existingCopy.hero.description)],
    components: [],
    technicalDetails: [
      existing(`Node ${existingCopy.hero.node}`),
      existing(`Mode ${existingCopy.hero.mode}`),
    ],
    showInRail: false,
  },
  {
    index: 1,
    anchor: 'stage-1',
    number: '01',
    title: 'Water sources',
    titleIsNew: true,
    start: 0.005,
    end: 0.15,
    copy: existingCopy.capabilities.waterSources.flatMap((source) => [
      existing(source.title),
      existing(source.description),
    ]),
    components: [
      newCopy('Roof catchment'),
      newCopy('Downpipe'),
      newCopy('Borewell + Pump 1'),
      newCopy('Municipal inlet'),
      newCopy('Rain-level sensor'),
    ],
    technicalDetails: [
      existing(existingCopy.capabilities.waterSources[0].description),
      existing(existingCopy.capabilities.waterSources[1].description),
      existing(existingCopy.capabilities.waterSources[2].description),
    ],
    showInRail: true,
  },
  {
    index: 2,
    anchor: 'stage-2',
    number: '02',
    title: existingCopy.architecture.subsystems[1].title,
    titleIsNew: false,
    start: 0.15,
    end: 0.21,
    copy: [existing(existingCopy.architecture.subsystems[1].description)],
    components: [
      newCopy('Raw-water tank T1'),
      newCopy('Water-level sensor'),
      newCopy('Level gauge'),
    ],
    technicalDetails: [
      existing(existingCopy.architecture.subsystems[1].category),
    ],
    showInRail: true,
  },
  {
    index: 3,
    anchor: 'stage-3',
    number: '03',
    title: 'Filtration',
    titleIsNew: true,
    start: 0.21,
    end: 0.3,
    copy: [existing(existingCopy.architecture.subsystems[2].description)],
    components: [
      newCopy('Sand'),
      newCopy('Charcoal'),
      newCopy('Gravel'),
      newCopy('Turbidity sensor'),
    ],
    technicalDetails: [
      existing(existingCopy.architecture.subsystems[2].category),
      newCopy('Multi-media filtration: sand, activated carbon, and gravel stages.'),
    ],
    showInRail: true,
  },
  {
    index: 4,
    anchor: 'stage-4',
    number: '04',
    title: 'Pumping and overhead storage',
    titleIsNew: true,
    start: 0.3,
    end: 0.38,
    copy: [
      existing(
        existingCopy.capabilities.items[2].description,
      ),
    ],
    components: [
      newCopy('Pump 2'),
      newCopy('Riser pipe'),
      newCopy('Pressure gauge'),
      newCopy('Rooftop tank T2'),
    ],
    technicalDetails: [
      newCopy('Variable-speed pressure modulation at 2.5 bar.'),
      newCopy('Automated overflow routing protects overhead tank capacity.'),
    ],
    showInRail: true,
  },
  {
    index: 5,
    anchor: 'stage-5',
    number: '05',
    title: 'Purification and distribution',
    titleIsNew: true,
    start: 0.38,
    end: 0.49,
    copy: [
      existing(existingCopy.architecture.subsystems[2].description),
      existing(existingCopy.capabilities.items[3].description),
    ],
    components: [
      newCopy('Drinking line'),
      newCopy('Daily-use line'),
      newCopy('UV chamber'),
      newCopy('pH and TDS sensor'),
    ],
    technicalDetails: [
      newCopy('Daily-use water is filtered but not further treated.'),
      newCopy('Verified drinking-line quality targets: pH 7.1, TDS 150 ppm.'),
    ],
    showInRail: true,
  },
  {
    index: 6,
    anchor: 'stage-6',
    number: '06',
    title: 'Household use',
    titleIsNew: true,
    start: 0.49,
    end: 0.58,
    copy: [
      newCopy(
        'Water does not disappear after use. Every drain is the start of the next stage.',
      ),
    ],
    components: [
      newCopy('Kitchen sink'),
      newCopy('Bathroom basin'),
      newCopy('Shower'),
      newCopy('Toilet'),
      newCopy('Washing machine'),
    ],
    technicalDetails: [
      newCopy('The drinking line feeds the kitchen tap.'),
      newCopy('The daily-use line feeds the shower, basin, toilet and washing machine.'),
    ],
    showInRail: true,
  },
  {
    index: 7,
    anchor: 'stage-7',
    number: '07',
    title: 'Wastewater collection',
    titleIsNew: true,
    start: 0.58,
    end: 0.65,
    copy: [
      newCopy(
        'Kitchen and bathroom wastewater are collected in separate pipes.',
      ),
    ],
    components: [
      newCopy('Wastewater stacks'),
      newCopy('Collection tank'),
    ],
    technicalDetails: [
      newCopy('Wastewater flows away from the clean-water risers.'),
    ],
    showInRail: true,
  },
  {
    index: 8,
    anchor: 'stage-8',
    number: '08',
    title: 'Secondary treatment',
    titleIsNew: true,
    start: 0.65,
    end: 0.74,
    copy: [
      newCopy(
        'Wastewater settles in a chamber, passes through sand and charcoal, then through a fine filter or UF unit and a pH check.',
      ),
      newCopy('Treated for non-potable reuse only. Not drinking water.'),
    ],
    components: [
      newCopy('Settling chamber'),
      newCopy('Sand and charcoal filter'),
      newCopy('Fine filter / UF'),
      newCopy('pH sensor'),
      newCopy('Proposed biofilter'),
    ],
    technicalDetails: [
      newCopy(
        'Treated wastewater is suitable for non-potable reuse such as gardening and car washing.',
      ),
    ],
    showInRail: true,
  },
  {
    index: 9,
    anchor: 'stage-9',
    number: '09',
    title: 'Reuse',
    titleIsNew: true,
    start: 0.74,
    end: 0.82,
    copy: [
      existing('Greywater offset to non-potable grid'),
      existing(existingCopy.futureImpact.impact[1].title),
      existing(existingCopy.futureImpact.impact[1].description),
    ],
    components: [newCopy('Gardening'), newCopy('Landscaping'), newCopy('Car washing')],
    technicalDetails: [],
    showInRail: true,
  },
  {
    index: 10,
    anchor: 'loop',
    number: '10',
    title: existingCopy.lifecycle,
    titleIsNew: false,
    start: 0.82,
    end: 0.88,
    copy: [existing(existingCopy.lifecycle)],
    components: [],
    technicalDetails: [],
    showInRail: false,
  },
  {
    index: 11,
    anchor: 'iot',
    number: '11',
    title: 'IoT monitoring',
    titleIsNew: true,
    start: 0.88,
    end: 1,
    copy: [
      existing(existingCopy.architecture.subsystems[0].title),
      existing(existingCopy.capabilities.items[0].title),
      existing(existingCopy.capabilities.items[5].title),
    ],
    components: [
      newCopy('Sensors'),
      newCopy('ESP32 control box'),
      newCopy('Cloud'),
    ],
    technicalDetails: [
      existing(existingCopy.architecture.subsystems[0].category),
    ],
    showInRail: true,
  },
]

export const introTransitionEndProgress =
  stages[1].start + (stages[1].end - stages[1].start) / 2

export function getStageIndexAtProgress(progress: number): number {
  const clampedProgress = Math.max(0, Math.min(1, progress))
  const stage = stages.find((item) => clampedProgress < item.end)
  return stage?.index ?? stages.length - 1
}

export function getStageIndexForAnchor(anchor: string): number {
  return stages.findIndex((stage) => stage.anchor === anchor)
}
