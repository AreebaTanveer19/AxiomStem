import { useState } from 'react'
import {
  subjectFilters,
  subjectModules,
} from '../../data/siteContent.js'
import { containerClass } from '../../lib/styles.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import SubjectModuleCard from './SubjectModuleCard.jsx'

function SubjectsSection() {
  const [activeFilter, setActiveFilter] = useState(subjectFilters[0])
  const visibleModules =
    activeFilter === subjectFilters[0]
      ? subjectModules
      : subjectModules.filter((module) => module.category === activeFilter)

  return (
    <section
      className="bg-[#f6f8fc] py-16 sm:py-20 lg:py-24"
      id="subjects"
      aria-labelledby="subjects-title"
    >
      <div className={containerClass}>
        <SectionHeading
          centered
          description="Choose a subject to explore topics we can work through together. Lessons can be tailored to the material and level you are studying."
          eyebrow="Comprehensive STEM coverage"
          title="Subjects & Core Modules"
          id="subjects-title"
        />

        <div
          aria-label="Filter subjects"
          className="mt-8 flex flex-wrap justify-center gap-2"
          role="group"
        >
          {subjectFilters.map((filter) => {
            const isActive = activeFilter === filter

            return (
              <button
                aria-pressed={isActive}
                className={`min-h-9 rounded-lg border px-3.5 py-2 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-xs ${
                  isActive
                    ? 'border-slate-950 bg-slate-950 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                }`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            )
          })}
        </div>

        <div
          aria-live="polite"
          className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
          id="subject-module-list"
        >
          {visibleModules.map((module) => (
            <SubjectModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SubjectsSection
