import RegistrationForm from '../registration/RegistrationForm.jsx'

const nextSteps = [
  {
    title: 'Review your learning goals',
    description:
      'Share your subject, course level, and the topics you want to focus on.',
  },
  {
    title: 'Discuss lesson fit',
    description:
      'We can talk through your questions, preferred schedule, and learning needs.',
  },
  {
    title: 'Plan next steps',
    description:
      'If it feels like a good fit, agree on a suitable way to get started.',
  },
]

function RegistrationSection() {
  return (
    <section
      className="registration-section py-12 sm:py-16 lg:py-20"
      id="register"
      aria-labelledby="registration-title"
    >
      <div className="registration-layout mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="text-white">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
            <span aria-hidden="true">✣</span>
            Start your learning journey
          </p>
          <h2
            className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            id="registration-title"
          >
            Register for personalized tutoring
          </h2>
          <p className="mt-3 max-w-md text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
            Complete the student registration form with your subjects, course
            level, and goals. I’ll review your enquiry and follow up by email
            to discuss possible next steps.
          </p>

          <div className="mt-5 max-w-md rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:p-5">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              What happens next?
            </h3>
            <ol className="mt-4 space-y-3">
              {nextSteps.map(({ title, description }, index) => (
                <li className="flex gap-3" key={title}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h4 className="text-[11px] font-semibold text-white">
                      {title}
                    </h4>
                    <p className="mt-1 text-[10px] leading-[1.5] text-slate-300">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 flex max-w-md items-start gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300">
              <svg
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M12 3 5 6v5c0 4.5 2.8 8 7 10 4.2-2 7-5.5 7-10V6l-7-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <p className="text-[10px] leading-[1.5] text-slate-300">
              Sending an enquiry does not commit you to lessons. You can discuss
              arrangements before deciding.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-2xl shadow-black/20 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold tracking-tight text-slate-950">
                Student Registration Form
              </h3>
              <p className="mt-1 text-[9px] text-slate-500">
                Fields marked with * are required
              </p>
            </div>
            <span className="mt-0.5 shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-medium text-emerald-700">
              Online tutoring
            </span>
          </div>
          <RegistrationForm />
        </div>
      </div>
    </section>
  )
}

export default RegistrationSection
