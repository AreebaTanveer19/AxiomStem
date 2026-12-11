import { subjectOptions } from '../../data/siteContent.js'

function SubjectSelector({ selectedSubjects, onChange }) {
  function toggleSubject(subject) {
    const nextSubjects = selectedSubjects.includes(subject)
      ? selectedSubjects.filter((selected) => selected !== subject)
      : [...selectedSubjects, subject]

    onChange(nextSubjects)
  }

  return (
    <fieldset>
      <legend className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-700">
        Subject(s) of interest
        <span className="ml-1 font-normal normal-case tracking-normal text-slate-400">
          (Select all that apply)
        </span>
        <span className="ml-1 text-indigo-600">*</span>
      </legend>
      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
        {subjectOptions.map((subject) => {
          const checked = selectedSubjects.includes(subject)

          return (
            <label
              className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-medium transition ${
                checked
                  ? 'border-indigo-500 bg-indigo-50/60 text-slate-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
              key={subject}
            >
              <input
                checked={checked}
                className="size-3.5 shrink-0 accent-indigo-600"
                name="subjects"
                onChange={() => toggleSubject(subject)}
                type="checkbox"
                value={subject}
              />
              {subject}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default SubjectSelector
