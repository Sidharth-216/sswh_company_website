import React from 'react'
import { ArrowRight, Info } from 'lucide-react'
import sswhLogo from '@/Logo/SSWH-LOGO.jpg'
import { existingCopy } from '@/content/existingCopy'

interface HeroSectionProps {
  onExploreSystem: () => void
  onAboutClick: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSystem,
  onAboutClick,
}) => {
  return (
    <section
      id="home"
      className="landing-hero landing-hero--standalone"
      aria-label="SSWH hero introduction"
    >
      <div className="landing-hero__backdrop" aria-hidden="true" />
      <div className="landing-hero__content">
        <div className="landing-hero__identity">
          <img
            src={sswhLogo}
            alt="SSWH Logo"
            className="landing-hero__logo"
            loading="eager"
            decoding="async"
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
            type="button"
            onClick={onExploreSystem}
            className="landing-hero__primary"
            id="hero-explore-system-btn"
          >
            <span>Explore the System</span>
            <ArrowRight aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onAboutClick}
            className="landing-hero__secondary"
            id="hero-about-sswh-btn"
          >
            <Info aria-hidden="true" />
            <span>About SSWH</span>
          </button>
        </div>
      </div>
    </section>
  )
}
