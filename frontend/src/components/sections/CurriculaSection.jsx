import { curriculumCards } from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'

function CurriculaSection() {
  return (
    <section
      className="bg-[#f6f8fc] pb-16 sm:pb-20"
      id="curricula"
      aria-labelledby="curricula-title"
    >
      <div className={`${containerClass} border-t border-slate-200 pt-8 sm:pt-10`}>
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-700">
              Global standards aligned
            </p>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
              id="curricula-title"
            >
              International curricula &amp; exam preparation
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600 sm:text-right">
            Share your course outline or exam board in your registration. We can
            plan lessons around the topics and requirements you are studying.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {curriculumCards.map(({ number, title, description }) => (
            <article
              className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
              key={number}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-50 font-mono text-[10px] font-bold text-indigo-700">
                {number}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CurriculaSection
