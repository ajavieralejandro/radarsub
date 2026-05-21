import type { SelectHTMLAttributes } from 'react'

type Option = {
  label: string
  value: string
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: Option[]
}

export const Select = ({ label, id, options, ...props }: SelectProps) => {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      <select className="input" id={id} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
