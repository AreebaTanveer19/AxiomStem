import { navigationLinks } from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'

function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div
        className={`${containerClass} grid min-h-16 grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]`}
      >
        <a
          aria-label="Axiom STEM home"
          className="flex w-fit items-center gap-2.5"
          href="#home"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-lg font-semibold text-indigo-300 shadow-sm">
            Σ
          </span>
          <span>
            <span className="block text-base font-bold leading-tight tracking-tight text-slate-950">
              Axiom<span className="text-indigo-600">STEM</span>
            </span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Math · Science · CS
            </span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-7 lg:flex"
        >
          {navigationLinks.map(({ href, label }) => (
            <a
              className="text-xs font-medium text-slate-600 transition hover:text-indigo-700 xl:text-sm"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          className="justify-self-end rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:px-5 sm:text-sm"
          href="#register"
        >
          Book an intro <span aria-hidden="true" className="ml-1">→</span>
        </a>
      </div>
      <nav
        aria-label="Mobile navigation"
        className={`${containerClass} flex gap-6 overflow-x-auto pb-3 text-xs font-medium text-slate-600 lg:hidden`}
      >
        {navigationLinks.map(({ href, label }) => (
          <a
            className="shrink-0 transition hover:text-indigo-700"
            href={href}
            key={href}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default SiteHeader
