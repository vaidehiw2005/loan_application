import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { SelectInput } from '../components/form/SelectInput'
import { TextInput } from '../components/form/TextInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const relationships = [
  { value: 'spouse', label: 'Spouse' },
  { value: 'parent', label: 'Parent' },
  { value: 'child', label: 'Child' },
  { value: 'sibling', label: 'Sibling' },
  { value: 'partner', label: 'Partner' },
  { value: 'other', label: 'Other' },
]

export default function CoApplicantStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const required = watch('coApplicant.required')

  const combinedIncome = useMemo(() => {
    const primary = watch('employmentIncome.monthlyIncome') ?? 0
    const coApplicant = watch('coApplicant.income') ?? 0
    return primary + coApplicant
  }, [watch])

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input
            id="co-applicant-required"
            type="checkbox"
            {...register('coApplicant.required')}
            className="h-4 w-4 rounded border-slate-300 text-sky-600"
          />
          <span>Include a co-applicant for stronger pre-approval</span>
        </label>
      </div>

      {required ? (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <FieldWrapper label="Full name" htmlFor="co-full-name" error={errors.coApplicant?.fullName?.message?.toString()}>
              <TextInput id="co-full-name" {...register('coApplicant.fullName')} />
            </FieldWrapper>
            <FieldWrapper label="Relationship" htmlFor="co-relationship" error={errors.coApplicant?.relationship?.message?.toString()}>
              <SelectInput id="co-relationship" {...register('coApplicant.relationship')}>
                <option value="">Select relationship</option>
                {relationships.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectInput>
            </FieldWrapper>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <FieldWrapper label="PAN" htmlFor="co-pan" error={errors.coApplicant?.pan?.message?.toString()}>
              <TextInput id="co-pan" {...register('coApplicant.pan')} placeholder="AAAAA0000A" />
            </FieldWrapper>
            <FieldWrapper label="Monthly income" htmlFor="co-income" error={errors.coApplicant?.income?.message?.toString()}>
              <TextInput id="co-income" type="number" {...register('coApplicant.income', { valueAsNumber: true })} />
            </FieldWrapper>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-700">Combined monthly income</p>
            <p className="text-lg font-semibold text-slate-900">₹{combinedIncome.toLocaleString('en-IN')}</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                id="co-consent"
                {...register('coApplicant.consentAccepted')}
                className="h-4 w-4 rounded border-slate-300 text-sky-600"
              />
              <span>Co-applicant consents to credit checks and KYC sharing.</span>
            </label>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          Adding a co-applicant improves approval probability and helps meet required affordability thresholds.
        </div>
      )}
    </div>
  )
}
