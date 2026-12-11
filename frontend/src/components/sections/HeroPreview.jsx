import { useEffect, useState } from 'react'
import { lessonPreviewItems } from '../../data/siteContent.js'

function getLocalTime() {
  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

function HeroPreview() {
  const [localTime, setLocalTime] = useState(getLocalTime)
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(getLocalTime())
    }, 60_000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <aside
      aria-label="A preview of a tutoring session"
      className="relative mx-auto w-full max-w-[430px] lg:ml-auto"
    >
      <div className="absolute -inset-5 rounded-[2rem] bg-indigo-500/10 blur-2xl" />
      <div className="relative rounded-2xl border border-slate-600/70 bg-slate-800/95 p-4 shadow-2xl shadow-black/30 sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rose-400" />
            <span className="size-2.5 rounded-full bg-amber-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded border border-indigo-400/30 bg-indigo-950/60 px-2 py-1 font-mono text-[10px] text-indigo-200 sm:text-xs">
            lesson_notes.jsx // live_session
          </span>
        </div>

        <div className="mt-5 rounded-xl border border-white/10 bg-slate-950/70 p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Concept in focus
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-200">
            “How does a derivative describe the way a function changes?”
          </p>
          <p className="mt-2 font-mono text-xs text-indigo-200">
            f(x) = x² <span className="text-slate-500">→</span> f&apos;(x) = 2x
          </p>
        </div>

        <ul className="mt-3 space-y-2.5">
          {lessonPreviewItems.map(({ number, title, description, accent }) => (
            <li
              className="flex gap-3 rounded-xl border border-white/5 bg-slate-700/65 p-3.5"
              key={number}
            >
              <span
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded ${accent} bg-opacity-20 font-mono text-[10px] font-bold text-white`}
              >
                {number}
              </span>
              <p className="text-xs leading-5 text-slate-300">
                <span className="font-semibold text-white">{title}:</span>{' '}
                {description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-400/25 bg-indigo-500/15 p-3.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
              Your local time
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-white">
              {localTime}{' '}
              <span className="text-xs text-indigo-200">({timeZone})</span>
            </p>
          </div>
          <a
            className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-indigo-100"
            href="#register"
          >
            Check availability
          </a>
        </div>
      </div>
    </aside>
  )
}

export default HeroPreview
