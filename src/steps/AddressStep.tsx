import { useCallback, useEffect, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { TextInput } from '../components/form/TextInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const pinLookupData: Record<string, { city: string; state: string }> = {
  '110001': { city: 'New Delhi', state: 'Delhi' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '560001': { city: 'Bengaluru', state: 'Karnataka' },
}

export default function AddressStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const sameAsPermanent = watch('addressInformation.sameAsPermanent')
  const pinCode = watch('addressInformation.current.pinCode')

  const handlePinLookup = useCallback(() => {
    const normalizedPin = pinCode?.replace(/\D/g, '').trim()
    if (!normalizedPin || normalizedPin.length !== 6) return
    const match = pinLookupData[normalizedPin]
    if (!match) return
    setValue('addressInformation.current.pinCode', normalizedPin)
    setValue('addressInformation.current.city', match.city)
    setValue('addressInformation.current.state', match.state)
  }, [pinCode, setValue])

  const permanentDisabled = useMemo(() => sameAsPermanent, [sameAsPermanent])

  useEffect(() => {
    if (sameAsPermanent) {
      setValue('addressInformation.permanent', undefined)
    }
  }, [sameAsPermanent, setValue])

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="PIN code" htmlFor="current-pin" error={errors.addressInformation?.current?.pinCode?.message?.toString()}>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <TextInput id="current-pin" inputMode="numeric" maxLength={6} {...register('addressInformation.current.pinCode')} />
            <button type="button" onClick={handlePinLookup} className="rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-600">
              Auto-fill
            </button>
          </div>
        </FieldWrapper>
        <FieldWrapper label="City" htmlFor="current-city" error={errors.addressInformation?.current?.city?.message?.toString()}>
          <TextInput id="current-city" {...register('addressInformation.current.city')} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="State" htmlFor="current-state" error={errors.addressInformation?.current?.state?.message?.toString()}>
          <TextInput id="current-state" {...register('addressInformation.current.state')} />
        </FieldWrapper>
        <FieldWrapper label="Street address" htmlFor="current-line1" error={errors.addressInformation?.current?.line1?.message?.toString()}>
          <TextInput id="current-line1" {...register('addressInformation.current.line1')} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Landmark" htmlFor="current-landmark" error={errors.addressInformation?.current?.landmark?.message?.toString()}>
          <TextInput id="current-landmark" {...register('addressInformation.current.landmark')} />
        </FieldWrapper>
        <FieldWrapper label="Address line 2" htmlFor="current-line2" error={errors.addressInformation?.current?.line2?.message?.toString()}>
          <TextInput id="current-line2" {...register('addressInformation.current.line2')} />
        </FieldWrapper>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5">
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" {...register('addressInformation.sameAsPermanent')} className="h-4 w-4 rounded border-slate-300 text-sky-600" />
          <span>Permanent address is same as current address</span>
        </label>
      </div>

      {!permanentDisabled ? (
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Permanent address</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <FieldWrapper label="PIN code" htmlFor="perm-pin" error={errors.addressInformation?.permanent?.pinCode?.message?.toString()}>
              <TextInput id="perm-pin" maxLength={6} {...register('addressInformation.permanent.pinCode')} />
            </FieldWrapper>
            <FieldWrapper label="City" htmlFor="perm-city" error={errors.addressInformation?.permanent?.city?.message?.toString()}>
              <TextInput id="perm-city" {...register('addressInformation.permanent.city')} />
            </FieldWrapper>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <FieldWrapper label="State" htmlFor="perm-state" error={errors.addressInformation?.permanent?.state?.message?.toString()}>
              <TextInput id="perm-state" {...register('addressInformation.permanent.state')} />
            </FieldWrapper>
            <FieldWrapper label="Street address" htmlFor="perm-line1" error={errors.addressInformation?.permanent?.line1?.message?.toString()}>
              <TextInput id="perm-line1" {...register('addressInformation.permanent.line1')} />
            </FieldWrapper>
          </div>
        </div>
      ) : null}
    </div>
  )
}
