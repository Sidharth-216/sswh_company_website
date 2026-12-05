import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Activity,
  Database,
  Droplet,
  Recycle,
  Cpu,
} from 'lucide-react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export const PlatformArchitecture: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()
  const subsystems = [
    {
      num: '01',
      title: 'Sensor Matrix & Telemetry',
      category: 'MODBUS RTU / MQTT PROTOCOL',
      description:
        'Continuous industrial-grade monitoring of pH, Turbidity, Dissolved Oxygen, Total Dissolved Solids, and high-precision fluid velocity across all capture nodes.',
      linkPath: '/monitoring',
      linkText: 'Inspect Live Sensors',
      icon: Activity,
    },
    {
      num: '02',
      title: 'Reservoirs & Catchment Manifolds',
      category: 'HYDROLOGICAL CAPACITANCE',
      description:
        'Multi-chamber atmospheric rainwater storage infrastructure with automated motorized valves, sediment settlement separators, and intelligent level balancing.',
      linkPath: '/tanks',
      linkText: 'View Reservoir Topology',
      icon: Database,
    },
    {
      num: '03',
      title: 'Closed-Loop Treatment & Potability',
      category: 'MULTI-BARRIER PURIFICATION',
      description:
        'Multi-stage filtration including sediment interception, activated carbon absorption, inline ultraviolet (UV) sterilization, and water quality parameter tracking.',
      linkPath: '/water-quality',
      linkText: 'Verify Water Purity',
      icon: Droplet,
    },
    {
      num: '04',
      title: 'Subterranean Aquifer Recharge',
      category: 'ECOLOGICAL GROUNDWATER INJECTION',
      description:
        'Gravity-assisted deep percolation wells and permeable bioremediation trenches designed to restore depleted regional water tables with purified excess rainwater.',
      linkPath: '/recharge',
      linkText: 'Examine Recharge Cycles',
      icon: Recycle,
    },
    {
      num: '05',
      title: 'AI Anomaly Detection & Insights',
      category: 'NEURAL PRECIPITATION MODELING',
      description:
        'Acoustic leak pinpointing and predictive rainfall catchment forecasting utilizing local meteorological radar data and hydrological machine learning inference.',
      linkPath: '/ai-insights',
      linkText: 'Open Predictive Engine',
      icon: Cpu,
    },
  ]

  return (
    <section
      ref={revealRef}
      id="architecture"
      className="relative z-10 border-b border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-[#060c0e] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#397DBD] dark:text-[#5494DA]">
            <span>// ARCHITECTURAL FOUNDATION</span>
          </div>

          <h2 className="mb-5 font-serif text-3xl font-light tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Engineered for zero-waste hydrological sovereignty.
          </h2>

          <p className="font-sans text-base font-light leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            SSWH unifies physical hydraulics and SCADA automation into a
            single cohesive control framework. Every drop captured from
            precipitation, industrial effluent, or greywater is accounted
            for, treated, and directed to purposeful reuse.
          </p>
        </div>

        {/* Subsystem Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {subsystems.map((sub) => {
            const Icon = sub.icon

            return (
              <div
                key={sub.num}
                className="group relative flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#5494DA]/50 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-serif text-3xl font-light text-[#397DBD]/90 dark:text-[#5494DA]/80">
                      {sub.num}
                    </span>

                    <div className="rounded bg-slate-100 p-2 text-slate-600 transition-colors group-hover:text-[#397DBD] dark:bg-white/5 dark:text-slate-400 dark:group-hover:text-[#73B9EE]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#397DBD] dark:text-[#73B9EE]">
                    {sub.category}
                  </div>

                  <h3 className="mb-3 font-serif text-2xl font-normal tracking-tight text-slate-900 dark:text-white">
                    {sub.title}
                  </h3>

                  <p className="mb-6 font-sans text-sm font-light leading-relaxed text-slate-600 dark:text-slate-400">
                    {sub.description}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 dark:border-white/10">
                  <Link
                    to={sub.linkPath}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-800 transition-colors group-hover:text-[#397DBD] dark:text-white dark:group-hover:text-[#73B9EE]"
                  >
                    <span>{sub.linkText}</span>

                    <ArrowRight className="h-3.5 w-3.5 text-[#397DBD] transition-transform duration-300 group-hover:translate-x-1 dark:text-[#5494DA]" />
                  </Link>
                </div>
              </div>
            )
          })}

          {/* Direct CTA Card: Command Center SCADA */}
          <div
            className="flex flex-col justify-between rounded-sm border border-[#5494DA]/30 bg-gradient-to-br from-[#5494DA]/15 via-white to-slate-50 p-8 transition-colors duration-300 dark:from-[#5494DA]/20 dark:via-slate-950/80 dark:to-black"
          >
            <div>
              <span className="font-serif text-3xl font-light text-[#397DBD] dark:text-[#73B9EE]">
                06
              </span>

              <div className="mb-2 mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#397DBD] dark:text-[#86CEFA]">
                UNIFIED OPERATIONS
              </div>

              <h3 className="mb-3 font-serif text-2xl font-normal tracking-tight text-slate-900 dark:text-white">
                Command Center SCADA
              </h3>

              <p className="mb-6 font-sans text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">
                Direct access to the operational dashboard featuring water
                flow diagrams, active alert mitigation, tank volume
                tracking, and compliance logs.
              </p>
            </div>

            {/* Keep the dashboard button inside the CTA card */}
            <div className="border-t border-slate-200 pt-5 dark:border-white/10">
              <Link
                to="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#5494DA] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-md shadow-[#5494DA]/25 transition-all duration-300 hover:bg-[#397DBD] dark:hover:bg-[#73B9EE]"
              >
                <span>Enter Command Center</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}