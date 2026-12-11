import HeroPreview from './HeroPreview.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { containerClass } from '../../lib/styles.js'

function HeroSection() {
  return (
    <section
      className="hero-grid relative isolate overflow-hidden text-white"
      id="home"
      aria-labelledby="hero-title"
    >
      <div
        className={`${containerClass} grid min-h-[620px] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.9fr] lg:py-24`}
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-indigo-100 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            Accepting international students for online sessions
          </p>
          <h1
            className="mt-7 max-w-[720px] text-5xl font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem]"
            id="hero-title"
          >
            Build confidence in
            <span className="hero-title-gradient block">
              Mathematics &amp; Science.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Personalized online tutoring from a Computer Science graduate.
            Turn difficult ideas into clear, step-by-step understanding.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#register">
              Schedule an intro session
              <span aria-hidden="true" className="ml-2">→</span>
            </ButtonLink>
            <ButtonLink href="#about" variant="secondary">
              <span aria-hidden="true" className="mr-2">▱</span>
              Meet your tutor
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-slate-400">
            1-on-1 online sessions · Flexible time zones · Your learning goals
          </p>
        </div>

        <HeroPreview />
      </div>
    </section>
  )
}

export default HeroSection
