import { stages } from './stages'

export const siteNavigation = [
  { label: 'Home', anchor: 'home' },
  { label: 'Our System', anchor: 'system' },
  { label: 'IoT Monitoring', anchor: 'iot' },
  { label: 'Technology', anchor: 'technology' },
  { label: 'Sustainability', anchor: 'sustainability' },
  { label: 'About', anchor: 'about' },
  { label: 'Contact', anchor: 'contact' },
] as const

export const stageNavigation = stages
  .filter((stage) => stage.showInRail)
  .map(({ anchor, number, title }) => ({ anchor, number, title }))
