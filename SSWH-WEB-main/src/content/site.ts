import { stages } from './stages'

export const siteNavigation = [
  { label: 'Home', anchor: 'home' },
  { label: 'About SSWH', anchor: 'about-sswh' },
  { label: 'The System', anchor: 'system' },
  { label: 'Impact', anchor: 'impact' },
  { label: 'Team', anchor: 'mentors' },
  { label: 'Contact', anchor: 'contact' },
] as const

export const stageNavigation = stages
  .filter((stage) => stage.showInRail)
  .map(({ anchor, number, title }) => ({ anchor, number, title }))
