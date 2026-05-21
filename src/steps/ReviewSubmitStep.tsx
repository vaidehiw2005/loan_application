import { useState, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { clearSavedApplicationState } from '../utils/persistence'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { TextInput } from '../components/form/TextInput'
import { SelectInput } from '../components/form/SelectInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const getEmi = (amount: number, tenureYears: number): number => {
  if (tenureYears <= 0) return 0
  return Math.ceil((amount / tenureYears / 12) * 1.05)
}

export default function ReviewSubmitStep() {
  const {
    watch,
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useFormContext<LoanApplicationFormValues>()

  const [submitted, setSubmitted] = useState(false)
  const values = watch()
  const emi = useMemo(() => getEmi(values.loanDetails.amount, values.loanDetails.tenureYears), [values.loanDetails.amount, values.loanDetails.tenureYears])

  const onSubmit = async (formData: LoanApplicationFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 700))
    clearSavedApplicationState()
    setSubmitted(true)
    reset(formData)
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Application summary</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-4">
            <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Loan type</dt>
            <dd className="mt-2 font-semibold text-slate-900 capitalize">{values.loanDetails.loanType}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Loan amount</dt>
            <dd className="mt-2 font-semibold text-slate-900">₹{values.loanDetails.amount.toLocaleString('en-IN')}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Tenure</dt>
            <dd className="mt-2 font-semibold text-slate-900">{values.loanDetails.tenureYears} years</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Estimated EMI</dt>
            <dd className="mt-2 font-semibold text-slate-900">₹{emi.toLocaleString('en-IN')}</dd>
          </div>
        </dl>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Agree to terms" htmlFor="agree-terms" error={errors.reviewConsent?.agreeTerms?.message?.toString()}>
          <div className="flex items-center gap-3">
            <input id="agree-terms" type="checkbox" {...register('reviewConsent.agreeTerms')} className="h-4 w-4 rounded border-slate-300 text-sky-600" />
            <span className="text-sm text-slate-700">I agree to the loan terms and conditions.</span>
          </div>
        </FieldWrapper>
        <FieldWrapper label="Agree to credit check" htmlFor="agree-credit" error={errors.reviewConsent?.agreeCreditCheck?.message?.toString()}>
          <div className="flex items-center gap-3">
            <input id="agree-credit" type="checkbox" {...register('reviewConsent.agreeCreditCheck')} className="h-4 w-4 rounded border-slate-300 text-sky-600" />
            <span className="text-sm text-slate-700">I consent to credit and identity verification.</span>
          </div>
        </FieldWrapper>
      </div>

      <FieldWrapper label="Agree privacy policy" htmlFor="agree-policy" error={errors.reviewConsent?.agreePolicy?.message?.toString()}>
        <div className="flex items-center gap-3">
          <input id="agree-policy" type="checkbox" {...register('reviewConsent.agreePolicy')} className="h-4 w-4 rounded border-slate-300 text-sky-600" />
          <span className="text-sm text-slate-700">I accept the privacy and data protection policy.</span>
        </div>
      </FieldWrapper>

      <button
        type="button"
        onClick={handleSubmit(onSubmit)}
        className="rounded-3xl bg-sky-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Submit application
      </button>

      {submitted ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-slate-900 shadow-sm">
          <p className="font-semibold">Application submitted successfully!</p>
          <p className="mt-2 text-sm text-slate-700">Your request has been queued for pre-approval review. A provisional ID has been generated and your data is securely stored.</p>
        </div>
      ) : null}
    </div>
  )
}
