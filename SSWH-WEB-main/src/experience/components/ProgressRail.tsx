import { stageNavigation } from '@/content/site'

interface ProgressRailProps {
  activeStage: number
  onSelect: (anchor: string) => void
}

export function ProgressRail({ activeStage, onSelect }: ProgressRailProps) {
  return (
    <nav
      className={`sswh-progress-rail${activeStage > 0 ? ' is-visible' : ''}`}
      aria-label="Water journey stages"
    >
      {stageNavigation.map((stage) => (
        <button
          key={stage.anchor}
          type="button"
          className="sswh-progress-rail__dot"
          aria-label={`Stage ${stage.number}: ${stage.title}`}
          aria-current={
            activeStage === Number(stage.number) ? 'step' : undefined
          }
          onClick={() => onSelect(stage.anchor)}
        >
          <span>{stage.number}</span>
        </button>
      ))}
    </nav>
  )
}
