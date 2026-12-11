import { teachingFeatures } from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'

const iconStyles = {
  indigo: 'bg-indigo-50 text-indigo-600',
  sky: 'bg-sky-50 text-sky-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
}

function FeatureIcon({ name }) {
  const sharedProps = {
    'aria-hidden': true,
    className: 'size-5',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  }

  if (name === 'layers') {
    return (
      <svg {...sharedProps}>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    )
  }

  if (name === 'bug') {
    return (
      <svg {...sharedProps}>
        <path d="M8 9h8v7a4 4 0 0 1-8 0V9Z" />
        <path d="M9 9a3 3 0 0 1 6 0M4 13h4m8 0h4M5 8l3 2m11-2-3 2M6 19l3-2m9 2-3-2M12 13v5" />
      </svg>
    )
  }

  if (name === 'globe') {
    return (
      <svg {...sharedProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" />
      </svg>
    )
  }

  return (
    <svg {...sharedProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="m9 12-1 9 4-2 4 2-1-9" />
    </svg>
  )
}

function TutorProfileCard() {
  return (
    <aside className="tutor-profile-card relative overflow-hidden rounded-2xl p-6 text-white shadow-xl shadow-slate-950/15 sm:p-7">
      <div className="absolute -right-20 -top-20 size-56 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-xl font-bold shadow-lg shadow-indigo-950/30">
          &gt;_
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
            Computer Science Graduate
          </p>
          <h3 className="mt-1 text-lg font-bold leading-tight sm:text-xl">
            Punjab University · PUCIT
          </h3>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Mathematics &amp; Science Tutor
          </p>
        </div>
      </div>

      <div className="relative my-5 h-px bg-white/10" />

      <p className="relative text-sm leading-6 text-slate-300">
        Computer science taught me to break complex problems into smaller,
        logical steps. I bring that same structured approach to mathematics and
        science, helping learners understand the ideas behind each solution.
      </p>

      <div className="relative mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
          <p className="text-xl font-bold tracking-tight text-white">1-on-1</p>
          <p className="mt-1.5 text-[11px] leading-4 text-slate-400">
            Personal attention shaped around your goals
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
          <p className="text-xl font-bold tracking-tight text-emerald-400">
            Online
          </p>
          <p className="mt-1.5 text-[11px] leading-4 text-slate-400">
            Lessons for international learners
          </p>
        </div>
      </div>
    </aside>
  )
}

function TeachingFeature({ icon, title, description, tone }) {
  return (
    <article className="flex items-start gap-3.5">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${iconStyles[tone]}`}
      >
        <FeatureIcon name={icon} />
      </span>
      <div>
        <h3 className="text-sm font-bold leading-5 text-slate-950">{title}</h3>
        <p className="mt-1 text-xs leading-[1.65] text-slate-600 sm:text-[13px]">
          {description}
        </p>
      </div>
    </article>
  )
}

function AboutSection() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      id="about"
      aria-labelledby="about-title"
    >
      <div
        className={`${containerClass} about-layout`}
      >
        <TutorProfileCard />

        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-indigo-700 sm:text-[11px]">
            <span aria-hidden="true">⌘</span>
            Why a Computer Science Graduate?
          </p>
          <h2
            className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            id="about-title"
          >
            An analytical, algorithmic approach to learning STEM
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            My Computer Science background from Punjab University’s PUCIT
            brings together mathematical thinking and structured problem
            solving. I use that perspective to break difficult topics into
            clear, manageable steps and help students understand how the ideas
            connect.
          </p>

          <div className="mt-7 grid gap-x-7 gap-y-6 sm:grid-cols-2">
            {teachingFeatures.map((feature) => (
              <TeachingFeature key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
