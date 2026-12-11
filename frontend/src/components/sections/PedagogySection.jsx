import { pedagogyFeatures } from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'

const featureTones = {
  indigo: 'bg-indigo-600',
  sky: 'bg-sky-600',
  emerald: 'bg-emerald-600',
  amber: 'bg-amber-500',
  violet: 'bg-purple-600',
  slate: 'bg-slate-900',
}

function FeatureIcon({ name }) {
  const props = {
    'aria-hidden': true,
    className: 'size-[18px]',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  }

  if (name === 'board') {
    return (
      <svg {...props}>
        <rect x="4" y="3" width="16" height="15" rx="2" />
        <path d="M8 21h8m-4-3v3m-3-9 2-2 2 2 3-4" />
      </svg>
    )
  }

  if (name === 'graph') {
    return (
      <svg {...props}>
        <path d="M3 19h18M5 16l4-5 3 2 6-8" />
        <path d="M14 5h4v4" />
      </svg>
    )
  }

  if (name === 'code') {
    return (
      <svg {...props}>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" />
      </svg>
    )
  }

  if (name === 'progress') {
    return (
      <svg {...props}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4.5V3h6v1.5M8.5 12l2.2 2.2 4.8-5" />
      </svg>
    )
  }

  if (name === 'exam') {
    return (
      <svg {...props}>
        <path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5m-9 5 1.5 1.5L15 11" />
      </svg>
    )
  }

  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function PedagogyCard({ icon, title, description, tone }) {
  return (
    <article className="min-h-40 rounded-xl border border-slate-200 bg-[#f7f9fc] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-900/5">
      <span
        className={`grid size-8 place-items-center rounded-lg text-white ${featureTones[tone]}`}
      >
        <FeatureIcon name={icon} />
      </span>
      <h3 className="mt-3 text-sm font-bold leading-5 text-slate-950">
        {title}
      </h3>
      <p className="mt-2 text-xs leading-[1.65] text-slate-600">
        {description}
      </p>
    </article>
  )
}

function PedagogySection() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      id="methodology"
      aria-labelledby="pedagogy-title"
    >
      <div className={`${containerClass} max-w-5xl`}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-indigo-700">
            Tech-enhanced pedagogy
          </p>
          <h2
            className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            id="pedagogy-title"
          >
            How a CS graduate upgrades online tutoring
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
            Make online learning clearer through visual examples, structured
            reasoning, and focused practice shaped around your goals.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pedagogyFeatures.map((feature) => (
            <PedagogyCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PedagogySection
