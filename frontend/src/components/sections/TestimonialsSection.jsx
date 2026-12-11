import { containerClass } from '../../lib/styles.js'
import SectionHeading from '../ui/SectionHeading.jsx'

function TestimonialsSection() {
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
          description="A good learning relationship starts with listening and finding the approach that works for you."
          eyebrow="Student feedback"
          title="Your questions are welcome here."
          light
          id="testimonials-title"
        />
        <blockquote className="rounded-2xl border border-white/15 bg-white/5 p-7 sm:p-9">
          <p className="text-lg leading-8 text-slate-200">
            Student testimonials will be added here when genuine feedback is
            available and shared with permission.
          </p>
        </blockquote>
      </div>
    </section>
  )
}

export default TestimonialsSection
