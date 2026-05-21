import { useEffect } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { loadApplicationState } from '../utils/persistence'
import type { LoanApplicationFormValues } from '../validation/schemas'

export const useSessionResume = (form: UseFormReturn<any>) => {
  useEffect(() => {
    let isActive = true

    const restore = async () => {
      const record = await loadApplicationState<LoanApplicationFormValues>()
      if (!isActive || !record) return
      form.reset(record.payload)
    }

    void restore()

    return () => {
      isActive = false
    }
  }, [form])
}
