import React from 'react'
import { CloudRain, EyeOff, Droplets } from 'lucide-react'
import landscapeImg from '@/assets/sswh-landscape.jpg'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export const WaterProblemSection: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()

  const challenges = [
    {
      icon: CloudRain,
      title: 'Uncaptured Atmospheric Runoff',
      text: 'Conventional buildings allow seasonal rooftop precipitation to drain into storm sewers rather than capturing and balancing it on site.',
    },
    {
      icon: EyeOff,
      title: 'Limited Operational Visibility',
      text: 'Traditional harvesting installations collect water passively with minimal real-time visibility into tank levels, line pressure, or water quality.',
    },
    {
      icon: Droplets,
      title: 'Single-Pass Consumption',
      text: 'Without separated distribution and greywater reclamation, potable-grade supply is routinely spent on landscaping and non-potable tasks.',
    },
  ]

  return (
    <section
      ref={revealRef}
      id="water-problem"
      className="landing-section-anchor relative z-10 border-b border-[#778899]/35 bg-[#F5F5DC] py-20 lg:py-28 text-[#2F4F4F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4F4F]">
              01 · THE WATER PROBLEM
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2F4F4F] leading-[1.08]">
              Traditional water infrastructure collects without visibility.
            </h2>

            <p className="font-serif text-base sm:text-lg leading-relaxed text-[#3d5656]">
              Buildings rely on fragmented rainwater, groundwater, and municipal lines that operate without unified measurement. When leaks occur, tanks overflow, or greywater goes unrecovered, valuable reserves are lost before facilities can respond.
            </p>

            <div className="space-y-4 pt-2 border-t border-[#778899]/30">
              {challenges.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-4 pt-2">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#ADD8E6] text-[#2F4F4F] border border-[#778899]/30">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#2F4F4F]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-serif text-sm sm:text-base leading-relaxed text-[#3d5656]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Framed Existing Landscape Asset */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-sm border border-[#778899]/40 bg-[#2F4F4F] shadow-xl">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src={landscapeImg}
                  alt="Water management basin and hydrological catchment facility"
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ADD8E6]/25 bg-[#2F4F4F] px-5 py-3.5 text-[#F5F5DC]">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#87CEEB]">
                  HYDROLOGICAL RESILIENCE
                </span>
                <span className="font-serif text-sm text-[#F5F5DC]">
                  Every unmonitored drop represents lost catchment capacity.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
