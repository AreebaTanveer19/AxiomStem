function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer border-t border-slate-800">
      <div className="site-footer-content">
        <div className="site-footer-main">
          <div>
            <a
              aria-label="AxiomSTEM home"
              className="inline-flex items-center gap-2"
              href="#home"
            >
              <span className="grid size-6 place-items-center rounded-md bg-indigo-600 text-sm font-semibold text-white">
                Σ
              </span>
              <span className="text-sm font-bold tracking-tight text-white">
                Axiom<span className="text-indigo-400">STEM</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-[10px] leading-[1.55] text-slate-400">
              1-on-1 online Mathematics, Physics, Chemistry, and Computer
              Science tutoring for international students, with clear
              explanations and 5+ years of tutoring experience.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/5 px-2 py-1 text-[9px] font-medium tracking-wide text-emerald-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400"
              />
              Available Worldwide · GMT / EST / GST / SGT Friendly
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[10px] font-bold uppercase tracking-wide text-white">
              Navigation
            </h2>
            <ul className="mt-2 space-y-1.5">
              <li>
                <a className="site-footer-link" href="#about">
                  About the Tutor
                </a>
              </li>
              <li>
                <a className="site-footer-link" href="#subjects">
                  STEM Subjects
                </a>
              </li>
              <li>
                <a className="site-footer-link" href="#curricula">
                  IGCSE, IB, AP &amp; A-Levels
                </a>
              </li>
              <li>
                <a className="site-footer-link" href="#methodology">
                  Teaching Tools
                </a>
              </li>
              <li>
                <a
                  className="site-footer-link font-semibold text-indigo-300"
                  href="#register"
                >
                  Student Registration
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-wide text-white">
              Direct Inquiries
            </h2>
            <ul className="mt-2 space-y-2">
              <li className="flex items-start gap-2 text-[10px] leading-4 text-slate-300">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 size-3 shrink-0 text-indigo-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <rect height="14" rx="2" width="18" x="3" y="5" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <a
                  className="site-footer-link"
                  href="mailto:admissions@axiomstem-tutoring.com"
                >
                  admissions@axiomstem-tutoring.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-[10px] leading-4 text-slate-300">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 size-3 shrink-0 text-indigo-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <rect height="12" rx="2" width="18" x="3" y="6" />
                  <path d="m10 10 5 2-5 2z" />
                </svg>
                <span>Zoom / Google Meet + Bitpaper &amp; Desmos</span>
              </li>
              <li className="flex items-start gap-2 text-[10px] leading-4 text-slate-300">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 size-3 shrink-0 text-indigo-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span>Mon - Sun · Flexible International Hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {year} AxiomSTEM International Tutoring. All rights reserved.</p>
          <p>Built with analytical precision for global learners.</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
