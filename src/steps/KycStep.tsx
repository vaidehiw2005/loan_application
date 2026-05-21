import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { TextInput } from '../components/form/TextInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

export default function KycStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const loanType = watch('loanDetails.loanType')
  const pan = watch('kycVerification.pan')
  const aadhaar = watch('kycVerification.aadhaar')

  useEffect(() => {
    if (pan && pan.length === 10) {
      setValue('kycVerification.panVerified', true)
    }
  }, [pan, setValue])

  useEffect(() => {
    if (aadhaar && aadhaar.replace(/\D/g, '').length === 12) {
      setValue('kycVerification.aadhaarVerified', true)
    }
  }, [aadhaar, setValue])

  return (
    <div className="space-y-8">
      <FieldWrapper label="PAN number" htmlFor="pan" error={errors.kycVerification?.pan?.message?.toString()}>
        <TextInput id="pan" maxLength={10} {...register('kycVerification.pan')} placeholder="AAAAA0000A" />
      </FieldWrapper>

      <FieldWrapper label="Aadhaar number" htmlFor="aadhaar" error={errors.kycVerification?.aadhaar?.message?.toString()}>
        <TextInput id="aadhaar" inputMode="numeric" maxLength={14} {...register('kycVerification.aadhaar')} placeholder="XXXX XXXX XXXX" />
      </FieldWrapper>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Accept KYC consent" htmlFor="consent" error={errors.kycVerification?.consentAccepted?.message?.toString()}>
          <div className="flex items-center gap-3">
            <input id="consent" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-sky-600" {...register('kycVerification.consentAccepted')} />
            <label htmlFor="consent" className="text-sm text-slate-700">
              I agree to electronic KYC verification and document checks.
            </label>
          </div>
        </FieldWrapper>
      </div>

      {loanType === 'home' ? (
        <FieldWrapper label="Passport number" htmlFor="passport" hint="Required for select property-backed home loans." error={errors.kycVerification?.passportNumber?.message?.toString()}>
          <TextInput id="passport" {...register('kycVerification.passportNumber')} placeholder="Optional passport number" />
        </FieldWrapper>
      ) : null}
    </div>
  )
}
