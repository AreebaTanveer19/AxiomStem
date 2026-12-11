import { useState } from 'react'
import { containerClass } from '../../lib/styles.js'
import SectionHeading from '../ui/SectionHeading.jsx'

const testimonialDrafts = [
  {
    subject: 'Mathematics student',
    quote:
      'Breaking problems into smaller steps helped me understand the ideas instead of just memorising formulas.',
  },
  {
    subject: 'Science student',
    quote:
      'The clear explanations and worked examples made challenging science topics easier to follow.',
  },
]

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTestimonial = testimonialDrafts[activeIndex]

  function showPrevious() {
    setActiveIndex((index) =>
      index === 0 ? testimonialDrafts.length - 1 : index - 1,
    )
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % testimonialDrafts.length)
  }

  return (
    <section
      className="bg-slate-950 py-20 text-white sm:py-24"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div
        className={`${containerClass} grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center`}
      >
        <SectionHeading
          description="Draft testimonial copy for layout. Replace it with feedback from actual students before publishing."
          eyebrow="Student feedback"
          title="Hear from our learners."
          light
          id="testimonials-title"
        />
        <div
          aria-label="Student testimonials"
          aria-roledescription="carousel"
          className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8"
          role="group"
        >
          <div aria-atomic="true" aria-live="polite" className="min-h-44">
            <blockquote key={activeTestimonial.subject}>
              <p className="text-lg leading-8 text-slate-200 sm:text-xl">
                “{activeTestimonial.quote}”
              </p>
              <footer className="mt-6 text-sm font-semibold text-slate-400">
                {activeTestimonial.subject}
              </footer>
            </blockquote>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              {testimonialDrafts.map(({ subject }, index) => (
                <button
                  aria-label={`Show testimonial ${index + 1}: ${subject}`}
                  aria-pressed={index === activeIndex}
                  className={`size-2.5 rounded-full transition-colors ${
                    index === activeIndex ? 'bg-indigo-400' : 'bg-white/30'
                  }`}
                  key={subject}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous testimonial"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
                onClick={showPrevious}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                aria-label="Next testimonial"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
                onClick={showNext}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
