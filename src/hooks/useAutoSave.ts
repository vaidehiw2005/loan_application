import { useEffect, useRef } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { saveApplicationState } from '../utils/persistence'
import { useLoanFormStore } from '../stores/useLoanFormStore'

const AUTO_SAVE_INTERVAL = 30_000

export const useAutoSave = (form: UseFormReturn<any>) => {
  const timerRef = useRef<number | null>(null)
  const setSaving = useLoanFormStore((state) => state.setSaving)
  const markSaved = useLoanFormStore((state) => state.markSaved)

  useEffect(() => {
    const save = async () => {
      setSaving(true)
      const values = form.getValues()
      await saveApplicationState(values)
      markSaved()
    }

    const schedule = () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(save, AUTO_SAVE_INTERVAL)
    }

    schedule()
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [form, markSaved, setSaving])
}
