import { inputClass } from '../../lib/styles.js'

const labelClass =
  'block text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-700'

export function FormField({
  children,
  className = '',
  label,
  required = false,
}) {
  return (
    <label className={`${labelClass} ${className}`}>
      {label}
      {required && <span className="ml-1 text-indigo-600">*</span>}
      {children}
    </label>
  )
}

export function TextInput(props) {
  return <input className={inputClass} {...props} />
}

export function TextArea(props) {
  return <textarea className={inputClass} {...props} />
}

export function SelectInput({ children, ...props }) {
  return (
    <select className={`${inputClass} appearance-none`} {...props}>
      {children}
    </select>
  )
}
