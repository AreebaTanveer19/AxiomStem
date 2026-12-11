import { lessonSteps } from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function LessonsSection() {
  return (
    <section
      className={`${containerClass} py-20 sm:py-24`}
      id="lessons"
      aria-labelledby="lessons-title"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading
            description="Make sense of a concept, see the reasoning behind each step, then apply it to a new problem."
            eyebrow="How lessons work"
            title="Understand it. Practice it. Own it."
            id="lessons-title"
          />
          <ButtonLink className="mt-8" href="#register">
            Start with your goals
          </ButtonLink>
        </div>
        <ol className="space-y-4">
          {lessonSteps.map(({ title, description }, index) => (
            <li
              className="flex gap-5 rounded-2xl border border-slate-200 p-6"
              key={title}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-50 font-semibold text-indigo-800">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default LessonsSection
