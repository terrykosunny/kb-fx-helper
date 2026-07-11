import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
}

export function Input({ label, className = '', id, ...props }: InputProps) {
  const inputId = id ?? props.name

  return (
    <label className="block space-y-1 text-sm" htmlFor={inputId}>
      {label ? <span className="text-muted">{label}</span> : null}
      <input id={inputId} className={`field ${className}`} {...props} />
    </label>
  )
}
