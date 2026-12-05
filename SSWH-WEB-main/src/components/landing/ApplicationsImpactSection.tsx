import React from 'react'
import { Building2, CheckCircle2, GraduationCap, Home, Sparkles } from 'lucide-react'
import { existingCopy } from '@/content/existingCopy'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export const ApplicationsImpactSection: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()

  const sectors = [
    {
      category: existingCopy.business.targetGroups[0].category,
      description: existingCopy.business.targetGroups[0].description,
      items: existingCopy.business.targetGroups[0].items,
      icon: Home,
    },
    {
      category: existingCopy.business.targetGroups[1].category,
      description: existingCopy.business.targetGroups[1].description,
      items: existingCopy.business.targetGroups[1].items,
      icon: GraduationCap,
    },
    {
      category: existingCopy.business.targetGroups[2].category,
      description: existingCopy.business.targetGroups[2].description,
      items: existingCopy.business.targetGroups[2].items,
      icon: Building2,
    },
  ]

  return (
    <section
      ref={revealRef}
      id="impact"
      className="landing-section-anchor relative z-10 border-b border-[#778899]/35 bg-[#F5F5DC] py-20 lg:py-28 text-[#2F4F4F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Applications */}
        <div className="max-w-3xl mb-14">
          <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4F4F]">
            06 · APPLICATIONS &amp; IMPACT
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2F4F4F] mb-5">
            {existingCopy.business.heading}
          </h2>
          <p className="font-serif text-base sm:text-lg leading-relaxed text-[#3d5656]">
            {existingCopy.business.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {sectors.map((sector) => {
            const Icon = sector.icon
            return (
              <div
                key={sector.category}
                className="rounded-sm border border-[#778899]/35 bg-[#fafae8] p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F4F4F]">
                    {sector.category}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#ADD8E6] text-[#2F4F4F]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <p className="mb-4 font-serif text-sm leading-relaxed text-[#3d5656]">
                  {sector.description}
                </p>
                <ul className="space-y-2 border-t border-[#778899]/25 pt-4">
                  {sector.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-serif text-sm text-[#2F4F4F]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2F4F4F]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Ecological Impact Pillars */}
        <div className="rounded-sm border border-[#2F4F4F]/30 bg-[#2F4F4F] p-8 sm:p-10 text-[#F5F5DC]">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#87CEEB]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>SUSTAINABILITY &amp; OPERATIONAL IMPACT</span>
          </div>
          <h3 className="mb-8 font-serif text-2xl sm:text-3xl font-normal text-[#F5F5DC]">
            Transforming water harvesting into a measurable environmental asset.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {existingCopy.futureImpact.impact.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-[#ADD8E6]/25 bg-[#243e3e] p-5"
              >
                <h4 className="mb-2 font-serif text-lg font-medium text-[#87CEEB]">
                  {pillar.title}
                </h4>
                <p className="font-serif text-sm leading-relaxed text-[#d7e6e6]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
