import React from 'react'
import { ArrowRight, Activity, ChevronDown } from 'lucide-react'
import sswhLogo from '@/Logo/SSWH-LOGO.jpg'
import { existingCopy } from '@/content/existingCopy'

interface HeroSectionProps {
  onGetStarted: () => void
  onExploreClick: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted, onExploreClick }) => {
  return (
    <section className="landing-hero" aria-label="SSWH water journey">
      <div className="landing-hero__content">
        <div className="landing-hero__identity">
          <img
            src={sswhLogo}
            alt="SSWH Logo"
            className="landing-hero__logo"
          />
          <span>{existingCopy.hero.brand}</span>
        </div>

        <h1 className="landing-hero__title">
          Save Water Today,
          <br />
          <span>Live Life Tomorrow.</span>
        </h1>

        <p className="landing-hero__description">
          {existingCopy.hero.description}
        </p>

        <div className="landing-hero__actions">
          <button
            onClick={onGetStarted}
            className="landing-hero__primary"
            id="hero-get-started-btn"
          >
            <span>{existingCopy.hero.getStarted}</span>
            <ArrowRight aria-hidden="true" />
          </button>

          <button
            onClick={onExploreClick}
            className="landing-hero__secondary"
          >
            <Activity aria-hidden="true" />
            <span>{existingCopy.hero.explorePlatform}</span>
          </button>
        </div>
      </div>

      <div className="landing-hero__status">
        <div>
          <span>NODE:</span>
          <strong>{existingCopy.hero.node}</strong>
        </div>
        <div>
          <span>MODE:</span>
          <strong>{existingCopy.hero.mode}</strong>
        </div>
        <div>
          <span>TELEMETRY BUS:</span>
          <strong>{existingCopy.hero.telemetryBus}</strong>
        </div>
        <button
          onClick={onExploreClick}
          aria-label="Scroll to discover architecture"
        >
          <span>{existingCopy.hero.discoverArchitecture}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
