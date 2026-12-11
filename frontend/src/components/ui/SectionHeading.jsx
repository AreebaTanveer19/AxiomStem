function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  id,
}) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p
        className={`text-sm font-bold uppercase tracking-[0.18em] ${
          light ? 'text-sky-300' : 'text-indigo-700'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-slate-950'
        }`}
        id={id}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-8 ${
            light ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
