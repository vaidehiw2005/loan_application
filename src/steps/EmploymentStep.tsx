import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { SelectInput } from '../components/form/SelectInput'
import { TextInput } from '../components/form/TextInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const employmentOptions = [
  { value: 'salaried', label: 'Salaried' },
  { value: 'selfEmployed', label: 'Self-employed' },
  { value: 'businessOwner', label: 'Business owner' },
]

export default function EmploymentStep() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const employmentType = watch('employmentIncome.employmentType')
  const monthlyIncome = watch('employmentIncome.monthlyIncome')
  const additionalIncome = watch('employmentIncome.additionalIncome') ?? 0

  const totalIncome = useMemo(() => monthlyIncome + additionalIncome, [monthlyIncome, additionalIncome])

  return (
    <div className="space-y-8">
      <FieldWrapper label="Employment type" htmlFor="employment-type" error={errors.employmentIncome?.employmentType?.message?.toString()}>
        <SelectInput id="employment-type" {...register('employmentIncome.employmentType')}>
          {employmentOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectInput>
      </FieldWrapper>

      {employmentType === 'salaried' ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <FieldWrapper label="Employer name" htmlFor="employer-name" error={errors.employmentIncome?.employerName?.message?.toString()}>
            <TextInput id="employer-name" {...register('employmentIncome.employerName')} />
          </FieldWrapper>
          <FieldWrapper label="Monthly salary" htmlFor="monthly-salary" error={errors.employmentIncome?.monthlySalary?.message?.toString()}>
            <TextInput id="monthly-salary" type="number" {...register('employmentIncome.monthlySalary', { valueAsNumber: true })} />
          </FieldWrapper>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <FieldWrapper label="Business name" htmlFor="business-name" error={errors.employmentIncome?.businessName?.message?.toString()}>
            <TextInput id="business-name" {...register('employmentIncome.businessName')} />
          </FieldWrapper>
          <FieldWrapper label="GST number" htmlFor="gst-number" error={errors.employmentIncome?.gstNumber?.message?.toString()}>
            <TextInput id="gst-number" {...register('employmentIncome.gstNumber')} placeholder="15-character GST" />
          </FieldWrapper>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Annual revenue" htmlFor="annual-revenue" error={errors.employmentIncome?.annualRevenue?.message?.toString()}>
          <TextInput id="annual-revenue" type="number" {...register('employmentIncome.annualRevenue', { valueAsNumber: true })} />
        </FieldWrapper>

        <FieldWrapper label="Monthly income" htmlFor="monthly-income" error={errors.employmentIncome?.monthlyIncome?.message?.toString()}>
          <TextInput id="monthly-income" type="number" {...register('employmentIncome.monthlyIncome', { valueAsNumber: true })} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Other monthly income" htmlFor="additional-income" error={errors.employmentIncome?.additionalIncome?.message?.toString()}>
          <TextInput id="additional-income" type="number" {...register('employmentIncome.additionalIncome', { valueAsNumber: true })} />
        </FieldWrapper>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Affordability</p>
          <p className="mt-2">Combined monthly income: ₹{totalIncome.toLocaleString('en-IN')}</p>
          <p className="mt-1">We will match EMI affordability based on 55% debt-service coverage.</p>
        </div>
      </div>
    </div>
  )
}
