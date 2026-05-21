import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
}

export const Input = ({ label, id, hint, ...props }: InputProps) => {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      <input className="input" id={id} {...props} />
      {hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  )
}
