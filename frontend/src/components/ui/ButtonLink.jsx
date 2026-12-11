const variants = {
  primary:
    'bg-indigo-600 text-white shadow-lg shadow-indigo-950/20 hover:bg-indigo-500 focus-visible:outline-indigo-600',
  secondary:
    'border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-white',
}

function ButtonLink({ children, href, variant = 'primary', className = '' }) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
      href={href}
    >
      {children}
    </a>
  )
}

export default ButtonLink
