import { useEffect, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useOtpSimulator } from '../hooks/useOtpSimulator'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { TextInput } from '../components/form/TextInput'
import { SelectInput } from '../components/form/SelectInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const genders = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
]

const statuses = [
  { value: 'single', label: 'Single' },
  { value: 'married', label: 'Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
]

export default function PersonalInfoStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const today = new Date().toISOString().split('T')[0]

  const { sendOtp, verifyOtp, isExpired, expiry } = useOtpSimulator()
  const mobile = watch('personalInformation.mobile')
  const email = watch('personalInformation.email')
  const otpCode = watch('personalInformation.otpCode')
  const [sentCode, setSentCode] = useState('')
  const [emailVerified, setEmailVerified] = useState(false)
  const [mobileVerified, setMobileVerified] = useState(false)

  useEffect(() => {
    if (emailVerified !== watch('personalInformation.emailVerified')) {
      setValue('personalInformation.emailVerified', emailVerified)
    }
  }, [emailVerified, setValue, watch])

  useEffect(() => {
    if (mobileVerified !== watch('personalInformation.mobileVerified')) {
      setValue('personalInformation.mobileVerified', mobileVerified)
    }
  }, [mobileVerified, setValue, watch])

  const handleSendOtp = () => {
    const generated = sendOtp()
    setSentCode(generated)
    setValue('personalInformation.otpSentAt', new Date().toISOString())
  }

  const handleVerifyOtp = () => {
    const valid = verifyOtp(otpCode ?? '')
    setMobileVerified(valid)
    if (!valid && isExpired) {
      setValue('personalInformation.otpCode', '')
    }
  }

  const age = Number(watch('personalInformation.age'))
  const ageHint = useMemo(() => {
    if (age < 21) return 'Applicants under 21 are eligible for shorter tenures and may need a co-applicant.'
    return 'Age verified for simplified approval.'
  }, [age])

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Full name" htmlFor="full-name" error={errors.personalInformation?.fullName?.message?.toString()}>
          <TextInput id="full-name" {...register('personalInformation.fullName')} />
        </FieldWrapper>

        <FieldWrapper label="Date of birth" htmlFor="dob" error={errors.personalInformation?.dob?.message?.toString()}>
          <TextInput id="dob" type="date" max={today} {...register('personalInformation.dob')} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Age" htmlFor="age" hint={ageHint} error={errors.personalInformation?.age?.message?.toString()}>
          <TextInput id="age" type="number" min={18} max={70} {...register('personalInformation.age', { valueAsNumber: true })} />
        </FieldWrapper>

        <FieldWrapper label="Gender" htmlFor="gender" error={errors.personalInformation?.gender?.message?.toString()}>
          <SelectInput id="gender" {...register('personalInformation.gender')}>
            {genders.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Marital status" htmlFor="marital-status" error={errors.personalInformation?.maritalStatus?.message?.toString()}>
          <SelectInput id="marital-status" {...register('personalInformation.maritalStatus')}>
            {statuses.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </FieldWrapper>

        <FieldWrapper label="Email" htmlFor="email" error={errors.personalInformation?.email?.message?.toString()}>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <TextInput id="email" type="email" {...register('personalInformation.email')} />
            <button
              type="button"
              onClick={() => setEmailVerified(true)}
              className="rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-600"
            >
              Simulate verify
            </button>
          </div>
          {emailVerified && <p className="text-xs text-emerald-700">Email verified for {email}</p>}
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Mobile" htmlFor="mobile" error={errors.personalInformation?.mobile?.message?.toString()}>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <TextInput id="mobile" type="tel" {...register('personalInformation.mobile')} />
            <button
              type="button"
              onClick={handleSendOtp}
              className="rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-600"
            >
              Send OTP
            </button>
          </div>
          {mobileVerified ? (
            <p className="text-xs text-emerald-700">Mobile verified successfully</p>
          ) : isExpired ? (
            <p className="text-xs text-rose-600">OTP expired. Request a new code.</p>
          ) : sentCode ? (
            <p className="text-xs text-slate-500">OTP sent. Use {sentCode} for simulation.</p>
          ) : null}
        </FieldWrapper>

        <FieldWrapper label="Alternate mobile" htmlFor="alternate-mobile" error={errors.personalInformation?.alternateMobile?.message?.toString()}>
          <TextInput id="alternate-mobile" type="tel" {...register('personalInformation.alternateMobile')} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
        <FieldWrapper label="OTP code" htmlFor="otp-code" error={errors.personalInformation?.otpCode?.message?.toString()}>
          <TextInput id="otp-code" type="text" {...register('personalInformation.otpCode')} />
        </FieldWrapper>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleVerifyOtp}
            className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Verify OTP
          </button>
        </div>
      </div>
    </div>
  )
}
