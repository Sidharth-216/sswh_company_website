import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import sswhLogo from '@/Logo/SSWH-LOGO.jpg'

interface LandingFooterProps {
  onNavigate?: (anchor: string) => void
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onNavigate }) => {
  const navLinks = [
    { label: 'Home', anchor: 'home' },
    { label: 'About SSWH', anchor: 'about-sswh' },
    { label: 'The System', anchor: 'system' },
    { label: 'How It Works', anchor: 'how-it-works' },
    { label: 'Key Features', anchor: 'features' },
    { label: 'Impact', anchor: 'impact' },
    { label: 'Team', anchor: 'mentors' },
  ]

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    anchor: string,
  ) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(anchor)
  }

  return (
    <footer
      id="contact"
      className="landing-footer-section landing-section-anchor relative z-10 text-[#d7e6e6] border-t border-[#ADD8E6]/20 pt-16 pb-12 text-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#ADD8E6]/18">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={sswhLogo}
                alt="SSWH Logo"
                className="h-8 w-8 rounded object-contain bg-[#F5F5DC] p-0.5"
              />
              <span className="font-mono text-lg text-[#F5F5DC] font-bold tracking-[0.14em]">
                SSWH
              </span>
            </div>
            <p className="text-[#d7e6e6] font-serif text-sm leading-relaxed">
              SSWH-Smart Sustainable Water Harvesting designed for continuous industrial, commercial, and municipal hydrological resilience.
            </p>
            <div className="font-mono text-[10px] tracking-[0.1em] text-[#87CEEB]">
              BUILDING ALPHA-1 SCADA FACILITY
            </div>
          </div>

          {/* Site Navigation */}
          <div>
            <div className="font-mono text-[#F5F5DC] uppercase tracking-[0.12em] mb-4 text-[11px] font-semibold">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 font-mono text-[11px]">
              {navLinks.map((item) => (
                <li key={item.anchor}>
                  <a
                    href={`/#${item.anchor}`}
                    onClick={(e) => handleAnchor(e, item.anchor)}
                    className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Routes */}
          <div>
            <div className="font-mono text-[#F5F5DC] uppercase tracking-[0.12em] mb-4 text-[11px] font-semibold">
              OPERATIONAL PLATFORM
            </div>
            <ul className="space-y-2.5 font-mono text-[11px]">
              <li>
                <Link to="/dashboard" className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors inline-flex items-center gap-1">
                  <span>Command Center</span>
                  <ArrowUpRight className="w-3 h-3 text-[#87CEEB]" />
                </Link>
              </li>
              <li>
                <Link to="/monitoring" className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors inline-flex items-center gap-1">
                  <span>Live Sensor Matrix</span>
                  <ArrowUpRight className="w-3 h-3 text-[#87CEEB]" />
                </Link>
              </li>
              <li>
                <Link to="/tanks" className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors">
                  Storage Reservoirs
                </Link>
              </li>
              <li>
                <Link to="/water-quality" className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors">
                  Water Quality &amp; Treatment
                </Link>
              </li>
              <li>
                <Link to="/wastewater" className="text-[#d7e6e6] hover:text-[#87CEEB] transition-colors">
                  Wastewater &amp; Greywater Reuse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Governance */}
          <div>
            <div className="font-mono text-[#F5F5DC] uppercase tracking-[0.12em] mb-4 text-[11px] font-semibold">
              CONTACT &amp; GOVERNANCE
            </div>
            <p className="text-[#d7e6e6] font-serif text-sm leading-relaxed mb-4">
              Designed to support operational water quality monitoring workflows and environmental sustainability frameworks.
            </p>
            <div className="space-y-1.5 text-[11px] font-mono">
              <a
                href="mailto:contact@sswh.io"
                className="inline-flex items-center gap-1.5 text-[#87CEEB] hover:text-[#ADD8E6] transition-colors"
              >
                <span>contact@sswh.io</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <div className="text-[#ADD8E6]">Building Alpha-1 SCADA Facility</div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#ADD8E6]">
          <div>
            © 2026 SSWH-SMART SUSTAINABLE WATER HARVESTING. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/reports" className="hover:text-[#87CEEB] transition-colors">
              COMPLIANCE AUDIT
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
