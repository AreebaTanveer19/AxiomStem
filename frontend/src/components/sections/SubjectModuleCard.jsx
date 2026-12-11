const toneStyles = {
  indigo: {
    icon: 'bg-indigo-50 text-indigo-600',
    badge: 'bg-indigo-50 text-indigo-700',
    link: 'text-indigo-700 hover:text-indigo-950',
  },
  sky: {
    icon: 'bg-sky-50 text-sky-600',
    badge: 'bg-sky-50 text-sky-700',
    link: 'text-sky-700 hover:text-sky-950',
  },
  emerald: {
    icon: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-50 text-emerald-800',
    link: 'text-emerald-700 hover:text-emerald-950',
  },
  violet: {
    icon: 'bg-violet-50 text-violet-600',
    badge: 'bg-violet-50 text-violet-700',
    link: 'text-violet-700 hover:text-violet-950',
  },
}

function SubjectModuleCard({ module }) {
  const styles = toneStyles[module.tone]

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-900/[0.06] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className={`grid size-9 place-items-center rounded-lg font-mono text-sm font-bold ${styles.icon}`}
        >
          {module.icon}
        </span>
        <span
          className={`rounded px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${styles.badge}`}
        >
          {module.label}
        </span>
      </div>

      <h3 className="mt-4 text-base font-bold leading-snug text-slate-950">
        {module.title}
      </h3>
      <p className="mt-2 text-xs leading-[1.65] text-slate-600">
        {module.description}
      </p>

      <ul className="mt-3.5 space-y-2">
        {module.topics.map((topic) => (
          <li
            className="flex items-start gap-2 text-[11px] leading-[1.5] text-slate-600"
            key={topic}
          >
            <span
              aria-hidden="true"
              className="mt-px text-xs font-semibold text-emerald-500"
            >
              ✓
            </span>
            <span>{topic}</span>
          </li>
        ))}
      </ul>

      <a
        className={`mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold transition ${styles.link}`}
        href="#register"
      >
        Ask about this subject
        <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}

export default SubjectModuleCard
