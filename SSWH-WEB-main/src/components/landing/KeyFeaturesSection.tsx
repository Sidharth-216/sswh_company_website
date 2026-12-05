import React from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Cpu, Database, ShieldCheck } from 'lucide-react'
import { existingCopy } from '@/content/existingCopy'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export const KeyFeaturesSection: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()

  const featureGroups = [
    {
      num: '01',
      tag: 'CATCHMENT & RESERVOIRS',
      title: existingCopy.architecture.subsystems[1].title,
      description: existingCopy.architecture.subsystems[1].description,
      highlights: [
        existingCopy.capabilities.waterSources[0].title,
        existingCopy.capabilities.waterSources[1].title,
        existingCopy.capabilities.waterSources[2].title,
      ],
      linkPath: '/tanks',
      linkText: 'Inspect Reservoirs',
      icon: Database,
    },
    {
      num: '02',
      tag: 'MULTI-BARRIER PURIFICATION',
      title: existingCopy.architecture.subsystems[2].title,
      description: existingCopy.architecture.subsystems[2].description,
      highlights: [
        'Sand, carbon & gravel media beds',
        'Inline UV drinking-line sterilization',
        'Separated daily-use & potable risers',
      ],
      linkPath: '/water-quality',
      linkText: 'Verify Water Purity',
      icon: ShieldCheck,
    },
    {
      num: '03',
      tag: 'SENSOR MATRIX & SCADA',
      title: existingCopy.architecture.subsystems[0].title,
      description: existingCopy.architecture.subsystems[0].description,
      highlights: [
        existingCopy.capabilities.items[0].title,
        existingCopy.capabilities.items[1].title,
        existingCopy.capabilities.items[2].title,
      ],
      linkPath: '/monitoring',
      linkText: 'View Live Sensors',
      icon: Activity,
    },
    {
      num: '04',
      tag: 'RECHARGE & PREDICTIVE AI',
      title: existingCopy.architecture.subsystems[4].title,
      description: existingCopy.architecture.subsystems[4].description,
      highlights: [
        existingCopy.architecture.subsystems[3].title,
        existingCopy.capabilities.items[4].title,
        existingCopy.capabilities.items[5].title,
      ],
      linkPath: '/ai-insights',
      linkText: 'Explore Analytics',
      icon: Cpu,
    },
  ]

  return (
    <section
      ref={revealRef}
      id="features"
      className="landing-section-anchor relative z-10 border-b border-[#ADD8E6]/25 bg-[#284343] py-20 lg:py-28 text-[#F5F5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#87CEEB]">
            05 · KEY FEATURES
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#F5F5DC] mb-5">
            {existingCopy.capabilities.heading}
          </h2>
          <p className="font-serif text-base sm:text-lg leading-relaxed text-[#d7e6e6]">
            {existingCopy.capabilities.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featureGroups.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.num}
                className="flex flex-col justify-between rounded-sm border border-[#ADD8E6]/25 bg-[#213737] p-7 sm:p-8 transition-colors hover:border-[#87CEEB]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#87CEEB]">
                      {group.num} · {group.tag}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#2F4F4F] border border-[#ADD8E6]/30 text-[#ADD8E6]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mb-3 font-serif text-2xl font-medium text-[#F5F5DC]">
                    {group.title}
                  </h3>

                  <p className="mb-6 font-serif text-sm sm:text-base leading-relaxed text-[#d7e6e6]">
                    {group.description}
                  </p>

                  <ul className="space-y-2 mb-6 border-t border-[#ADD8E6]/18 pt-4">
                    {group.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#ADD8E6]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#87CEEB] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#ADD8E6]/18">
                  <Link
                    to={group.linkPath}
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#87CEEB] hover:text-[#F5F5DC] transition-colors"
                  >
                    <span>{group.linkText}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
