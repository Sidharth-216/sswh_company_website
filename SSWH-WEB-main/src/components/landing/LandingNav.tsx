import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { siteNavigation, stageNavigation } from '@/content/site'
import { stages } from '@/content/stages'
import sswhLogo from '@/Logo/SSWH-LOGO.jpg'

interface LandingNavProps {
  onGetStarted: () => void
  onNavigate: (anchor: string) => void
  activeStage?: number
}

export function LandingNav({
  onGetStarted,
  onNavigate,
  activeStage = 0,
}: LandingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const currentStage = stages[activeStage]

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMobileOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    document.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const navigate = (anchor: string) => {
    setMobileOpen(false)
    onNavigate(anchor)
  }

  return (
    <header ref={navRef} className="sswh-nav">
      <div className="sswh-nav__bar">
        <Link
          to="/#home"
          onClick={(event) => {
            event.preventDefault()
            navigate('home')
          }}
          className="sswh-nav__brand"
        >
          <img src={sswhLogo} alt="SSWH Logo" />
          <span>
            <strong>SSWH</strong>
            <small>SSWH-Smart Sustainable Water Harvesting</small>
          </span>
        </Link>

        {activeStage > 0 && currentStage && (
          <div className="sswh-nav__stage-pill" aria-hidden="true">
            <span className="sswh-nav__stage-dot" />
            <span>
              {currentStage.number} · {currentStage.title}
            </span>
          </div>
        )}

        <nav className="sswh-nav__links" aria-label="Main navigation">
          {siteNavigation.map((item) => {
            const isActive =
              (item.anchor === 'home' && activeStage === 0) ||
              (item.anchor === 'system' && activeStage >= 1 && activeStage <= 10) ||
              (item.anchor === 'iot' && activeStage === 11)
            return (
              <button
                key={item.anchor}
                type="button"
                className={isActive ? 'is-active' : undefined}
                onClick={() => navigate(item.anchor)}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="sswh-nav__actions">
          <button
            type="button"
            className="sswh-nav__get-started"
            onClick={onGetStarted}
          >
            Get Started
          </button>
          <button
            type="button"
            className="sswh-nav__mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="sswh-mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="sswh-mobile-nav" className="sswh-nav__mobile-sheet">
          <nav aria-label="Mobile navigation">
            {siteNavigation.map((item) => (
              <button
                key={item.anchor}
                type="button"
                onClick={() => navigate(item.anchor)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="sswh-nav__stage-list">
            <h2>Journey stages</h2>
            {stageNavigation.map((stage) => (
              <button
                key={stage.anchor}
                type="button"
                onClick={() => navigate(stage.anchor)}
              >
                <span>{stage.number}</span>
                {stage.title}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sswh-nav__get-started"
            onClick={onGetStarted}
          >
            Get Started
          </button>
        </div>
      )}
    </header>
  )
}
