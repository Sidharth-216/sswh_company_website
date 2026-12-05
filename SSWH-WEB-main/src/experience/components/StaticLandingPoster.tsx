import { existingCopy } from '@/content/existingCopy'
import sswhLogo from '@/Logo/SSWH-LOGO.jpg'
import sswhHero from '@/assets/sswh-light-hero.webp'

interface StaticLandingPosterProps {
  onGetStarted: () => void
  onExplore: () => void
}

export function StaticLandingPoster({
  onGetStarted,
  onExplore,
}: StaticLandingPosterProps) {
  return (
    <section
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b1c2b] via-[#07111d] to-[#05090b] px-5 pb-8 pt-24 text-white sm:px-10"
      style={{
        backgroundImage: `linear-gradient(rgb(5 16 21 / 62%), rgb(5 16 21 / 72%)), url("${sswhHero}")`,
        backgroundPosition: 'center, center 54%',
        backgroundSize: 'cover',
      }}
      aria-label="SSWH water journey"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(84,148,218,0.28),transparent_45%)]" />
      <div className="relative z-10 mx-auto w-full max-w-7xl py-16">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <img
            src={sswhLogo}
            alt="SSWH company logo"
            className="h-20 w-20 rounded-full bg-white object-cover shadow-[0_0_3rem_rgba(129,209,220,0.2)]"
          />
          <span className="font-mono text-xs tracking-[0.2em] text-[#86CEFA]">
            {existingCopy.hero.brand}
          </span>
        </div>
        <h1 className="mx-auto max-w-4xl text-center font-serif text-5xl font-light leading-tight tracking-tight sm:text-7xl">
          Save Water Today,
          <br />
          <span className="italic text-[#86CEFA]">Live Life Tomorrow.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center font-sans text-base leading-relaxed text-slate-200 sm:text-lg">
          {existingCopy.hero.description}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="rounded-sm bg-[#5494DA] px-7 py-4 font-mono text-xs font-bold tracking-[0.18em] text-white"
            onClick={onGetStarted}
          >
            {existingCopy.hero.getStarted}
          </button>
          <button
            type="button"
            className="rounded-sm border border-white/40 bg-white/10 px-7 py-4 font-mono text-xs tracking-[0.16em] text-white"
            onClick={onExplore}
          >
            {existingCopy.hero.explorePlatform}
          </button>
        </div>
      </div>
      <p className="relative z-10 font-mono text-[10px] tracking-[0.18em] text-slate-300">
        {existingCopy.hero.discoverArchitecture}
      </p>
    </section>
  )
}
