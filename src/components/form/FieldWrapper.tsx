import type { ReactNode } from 'react'

interface FieldWrapperProps {
  label: string
  htmlFor: string
  children: ReactNode
  error?: string | undefined
  hint?: string | undefined
}

export const FieldWrapper = ({ label, htmlFor, children, error, hint }: FieldWrapperProps) => {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-900">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
      {error ? <p role="alert" className="text-xs font-medium text-rose-600">{error}</p> : null}
    </div>
  )
}
