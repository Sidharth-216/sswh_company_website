import React from 'react'
import { ArrowDown, Cpu, Database, Droplet, Recycle } from 'lucide-react'
import { existingCopy } from '@/content/existingCopy'
import { useScrollReveal } from '@/hooks/useScrollReveal'

interface IntroducingSSWHSectionProps {
  onExploreSystem: () => void
}

export const IntroducingSSWHSection: React.FC<IntroducingSSWHSectionProps> = ({
  onExploreSystem,
}) => {
  const revealRef = useScrollReveal<HTMLElement>()

  const pillars = [
    {
      num: '01',
      title: 'Unified Multi-Source Intake',
      description:
        'Coordinates rooftop rainwater catchment, controlled groundwater abstraction, and municipal supply into balanced raw-water storage.',
      icon: Database,
    },
    {
      num: '02',
      title: 'Dedicated Dual Treatment',
      description:
        'Separates multi-barrier UV-sterilized drinking water from filtered daily-use supply so each line matches its intended purpose.',
      icon: Droplet,
    },
    {
      num: '03',
      title: 'Continuous SCADA Telemetry',
      description:
        'Tracks tank levels, fluid velocity, line pressure, pH, turbidity, and dissolved solids across building nodes in real time.',
      icon: Cpu,
    },
    {
      num: '04',
      title: 'Closed-Loop Greywater Reuse',
      description:
        'Routes household wastewater through settling and secondary filtration for non-potable landscaping and facility reuse.',
      icon: Recycle,
    },
  ]

  return (
    <section
      ref={revealRef}
      id="about-sswh"
      className="landing-section-anchor relative z-10 border-b border-[#ADD8E6]/25 bg-[#2F4F4F] py-20 lg:py-28 text-[#F5F5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-[#ADD8E6]/20">
          <div className="max-w-3xl">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#87CEEB]">
              02 · INTRODUCING SSWH
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#F5F5DC] leading-[1.08] mb-5">
              {existingCopy.architecture.heading}
            </h2>
            <p className="font-serif text-base sm:text-lg leading-relaxed text-[#d7e6e6]">
              {existingCopy.architecture.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreSystem}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 self-start lg:self-end rounded-sm bg-[#87CEEB] hover:bg-[#ADD8E6] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#192d2d] transition-colors cursor-pointer"
          >
            <span>Inspect 3D Architecture</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.num}
                className="flex flex-col justify-between rounded-sm border border-[#ADD8E6]/25 bg-[#243e3e] p-6 transition-colors hover:border-[#87CEEB]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono text-lg font-semibold text-[#87CEEB]">
                      {pillar.num}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#2F4F4F] border border-[#ADD8E6]/30 text-[#ADD8E6]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mb-2.5 font-serif text-xl font-medium text-[#F5F5DC]">
                    {pillar.title}
                  </h3>
                  <p className="font-serif text-sm leading-relaxed text-[#d7e6e6]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
