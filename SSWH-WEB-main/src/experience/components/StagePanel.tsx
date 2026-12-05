import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { stages, type JourneyStage } from '@/content/stages'
import { getProgress } from '@/experience/state/progressStore'

interface StagePanelProps {
  stage: JourneyStage
  onSelectStage?: (stageIndex: number) => void
}

const stageNetworkTag: Record<number, { label: string; color: string }> = {
  1: { label: 'Raw Intake Network', color: '#86CEFA' },
  2: { label: 'Raw Storage Buffer', color: '#73B9EE' },
  3: { label: 'Multi-Media Filtration', color: '#5494DA' },
  4: { label: 'Pressurized Riser · 2.5 bar', color: '#5494DA' },
  5: { label: 'Dual Drinking + Daily-Use', color: '#1F5FA6' },
  6: { label: 'Point-of-Use Fixtures', color: '#5494DA' },
  7: { label: 'Wastewater Drain Stacks', color: '#9A6A3A' },
  8: { label: 'Non-Potable Reclamation', color: '#9A6A3A' },
  9: { label: 'Treated Reuse Grid', color: '#3E9B5F' },
  10: { label: 'Closed-Loop Architecture', color: '#73B9EE' },
  11: { label: 'ESP32 · MQTT Telemetry', color: '#86CEFA' },
}

export function StagePanel({ stage, onSelectStage }: StagePanelProps) {
  const networkTag = stageNetworkTag[stage.index]
  const t1LevelTextRef = useRef<HTMLSpanElement>(null)
  const t1LevelBarRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (stage.index !== 2) return
    let raf = 0
    const tick = () => {
      const ratio = Math.max(0, Math.min(1, (getProgress() - 0.15) / 0.06))
      const pct = Math.round(30 + ratio * 45)
      if (t1LevelTextRef.current) t1LevelTextRef.current.textContent = `${pct}%`
      if (t1LevelBarRef.current) t1LevelBarRef.current.style.width = `${pct}%`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [stage.index])

  const totalStages = stages.length - 1
  const pctComplete = Math.round((stage.index / totalStages) * 100)

  return (
    <article
      className="sswh-stage-panel"
      data-testid="stage-panel"
      data-stage={stage.anchor}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="sswh-stage-panel__progress" aria-hidden="true">
        <span style={{ width: `${pctComplete}%` }} />
      </div>

      <div className="sswh-stage-panel__eyebrow">
        <span className="sswh-stage-panel__num">{stage.number}</span>
        <span>WATER JOURNEY</span>
        {networkTag && (
          <span className="sswh-stage-panel__tag">
            <i style={{ backgroundColor: networkTag.color }} aria-hidden="true" />
            {networkTag.label}
          </span>
        )}
      </div>

      <h2>{stage.title}</h2>

      <div className="sswh-stage-panel__copy">
        {stage.copy.map((item, index) => (
          <p key={`${stage.anchor}-copy-${index}`}>{item.text}</p>
        ))}
      </div>

      {stage.index === 2 && (
        <div className="mt-4 rounded-sm border border-[#73B9EE]/35 bg-[#5494DA]/15 p-3 text-xs">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[#BAE6FD]">
            <span>Level sensor → Tank T1</span>
            <span ref={t1LevelTextRef} className="font-semibold text-white">30%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <span
              ref={t1LevelBarRef}
              className="block h-full bg-[#38BDF8] transition-[width] duration-75"
              style={{ width: '30%' }}
            />
          </div>
        </div>
      )}

      {stage.index === 5 && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-sm border border-[#38BDF8]/45 bg-[#1F5FA6]/25 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#BAE6FD]">
              Drinking Line
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-100">
              UV sterilization + carbon/fine filter + pH 7.1 / TDS 150 ppm check → kitchen taps.
            </p>
          </div>
          <div className="rounded-sm border border-[#5494DA]/45 bg-[#5494DA]/15 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#BAE6FD]">
              Daily-Use Line
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-100">
              Filtered only (no UV) → bathing, basin, toilet flushing &amp; laundry.
            </p>
          </div>
        </div>
      )}

      {stage.index === 8 && (
        <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-[#3E9B5F]/55 bg-[#3E9B5F]/20 p-3 text-xs text-emerald-100">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <span>
            Non-potable reuse grade: suitable for landscape irrigation and vehicle washing only.
          </span>
        </div>
      )}

      {stage.components.length > 0 && (
        <div className="sswh-stage-panel__components">
          <h3>Components</h3>
          <ul>
            {stage.components.map((component) => (
              <li key={component.text}>{component.text}</li>
            ))}
          </ul>
        </div>
      )}

      {stage.technicalDetails.length > 0 && (
        <details className="sswh-stage-panel__details">
          <summary>Technical details</summary>
          <ul>
            {stage.technicalDetails.map((detail) => (
              <li key={detail.text}>{detail.text}</li>
            ))}
          </ul>
        </details>
      )}

      {onSelectStage && (
        <div className="sswh-stage-panel__nav">
          <button
            type="button"
            onClick={() => onSelectStage(Math.max(0, stage.index - 1))}
            aria-label="Previous stage"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className="sswh-stage-panel__counter">
            {stage.number} / {String(totalStages).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() =>
              onSelectStage(Math.min(totalStages, stage.index + 1))
            }
            disabled={stage.index >= totalStages}
            aria-label="Next stage"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  )
}
