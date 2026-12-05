import React from 'react'
import { existingCopy } from '@/content/existingCopy'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export const HowItWorksSection: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()

  const steps = [
    {
      step: '01',
      title: 'Water Collection',
      summary:
        'Rooftop rainwater catchment, borewell groundwater backup, and metered municipal supply converge into the raw-water storage tank.',
    },
    {
      step: '02',
      title: 'Processing & Filtration',
      summary:
        'Multi-stage sand, activated carbon, and gravel media remove suspended solids before pressurized pumping lifts water to overhead storage.',
    },
    {
      step: '03',
      title: 'Storage & Dual Distribution',
      summary:
        'Overhead reserves split into a UV-sterilized drinking line for kitchen taps and a filtered daily-use line for showers, basins, and laundry.',
    },
    {
      step: '04',
      title: 'Monitoring',
      summary:
        'In-line ultrasonic level probes, flow meters, pressure transducers, pH, turbidity, and TDS sensors report continuously to the SCADA hub.',
    },
    {
      step: '05',
      title: 'Reclamation & Reuse',
      summary:
        'Separate wastewater stacks route greywater through settling and secondary filtration into a dedicated non-potable irrigation and wash grid.',
    },
  ]

  return (
    <section
      ref={revealRef}
      id="how-it-works"
      className="landing-section-anchor relative z-10 border-b border-[#778899]/35 bg-[#F5F5DC] py-20 lg:py-28 text-[#2F4F4F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4F4F]">
            04 · HOW IT WORKS
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#2F4F4F] mb-4">
            A clear closed-loop water lifecycle from roof to reuse.
          </h2>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.06em] text-[#455e5e]">
            {existingCopy.lifecycle}
          </p>
        </div>

        <ol className="divide-y divide-[#778899]/30 border-y border-[#778899]/30">
          {steps.map((item) => (
            <li
              key={item.step}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-7 items-baseline"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#2F4F4F] font-mono text-xs font-bold text-[#F5F5DC]">
                  {item.step}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#455e5e]">
                  STAGE
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl font-medium text-[#2F4F4F]">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="font-serif text-base leading-relaxed text-[#3d5656]">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
