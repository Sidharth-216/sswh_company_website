import { useState } from 'react'
import { Layers, X } from 'lucide-react'
import { pipeLegend } from '@/content/pipes'

interface PipeLegendProps {
  activeStage: number
}

export function PipeLegend({ activeStage }: PipeLegendProps) {
  const isCompleteLoop = activeStage === 10
  const [expanded, setExpanded] = useState(false)
  const open = isCompleteLoop || expanded

  if (activeStage === 0) return null

  return (
    <div className="sswh-pipe-legend">
      {!open ? (
        <button
          type="button"
          className="sswh-pipe-legend__toggle"
          onClick={() => setExpanded(true)}
          aria-expanded={false}
        >
          <Layers className="h-3.5 w-3.5 text-[#86CEFA]" aria-hidden="true" />
          <span>Pipe Legend</span>
        </button>
      ) : (
        <aside
          className="sswh-pipe-legend__card"
          aria-label="Water pipe network legend"
        >
          <div className="sswh-pipe-legend__header">
            <span>PIPE NETWORK KEY</span>
            {!isCompleteLoop && (
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse pipe legend"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <ul>
            {pipeLegend.map((entry) => (
              <li key={entry.kind}>
                <span
                  className={`sswh-pipe-legend__swatch${entry.kind === 'drinking' ? ' is-drinking' : ''}`}
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
                <div>
                  <strong>{entry.label}</strong>
                  <small>{entry.cue}</small>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
