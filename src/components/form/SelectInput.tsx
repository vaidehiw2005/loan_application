import { forwardRef } from 'react'
import type { SelectHTMLAttributes } from 'react'

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string
}

export const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ className = '', error, ...props }, ref) => (
    <select
      ref={ref}
      className={`block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:bg-slate-100 ${className}`}
      {...props}
      aria-invalid={Boolean(error)}
    />
  ),
)

SelectInput.displayName = 'SelectInput'
