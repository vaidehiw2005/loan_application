import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { formatInr, parseInr } from '../utils/currency'
import { FieldWrapper } from '../components/form/FieldWrapper'
import { SelectInput } from '../components/form/SelectInput'
import { TextInput } from '../components/form/TextInput'
import type { LoanApplicationFormValues } from '../validation/schemas'

const purposes = {
  personal: ['Wedding', 'Medical', 'Education', 'Vacation', 'Debt consolidation'],
  home: ['Home purchase', 'Home renovation', 'Land purchase', 'Balance transfer'],
  business: ['Working capital', 'Equipment', 'Expansion', 'Vendor finance'],
}

export default function LoanDetailsStep() {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<LoanApplicationFormValues>()

  const loanType = watch('loanDetails.loanType')
  const amount = watch('loanDetails.amount')
  const tenure = watch('loanDetails.tenureYears')

  useEffect(() => {
    if (loanType === 'home' && tenure > 25) {
      setValue('loanDetails.tenureYears', 25)
    }
  }, [loanType, tenure, setValue])

  const amountRegistration = register('loanDetails.amount', { valueAsNumber: true })
  const handleAmountChange = (value: string) => {
    const parsed = parseInr(value)
    setValue('loanDetails.amount', parsed, { shouldValidate: true })
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Loan type" htmlFor="loan-type" error={errors.loanDetails?.loanType?.message?.toString()}>
          <SelectInput id="loan-type" {...register('loanDetails.loanType')}>
            <option value="personal">Personal Loan</option>
            <option value="home">Home Loan</option>
            <option value="business">Business Loan</option>
          </SelectInput>
        </FieldWrapper>

        <FieldWrapper label="Loan tenure (years)" htmlFor="loan-tenure" error={errors.loanDetails?.tenureYears?.message?.toString()}>
          <TextInput id="loan-tenure" type="number" min={1} max={loanType === 'home' ? 25 : 30} {...register('loanDetails.tenureYears', { valueAsNumber: true })} />
        </FieldWrapper>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldWrapper label="Loan amount" htmlFor="loan-amount" error={errors.loanDetails?.amount?.message?.toString()}>
          <TextInput
            id="loan-amount"
            inputMode="numeric"
            value={formatInr(amount)}
            onChange={(event) => {
              handleAmountChange(event.target.value)
              amountRegistration.onChange(event)
            }}
            onBlur={amountRegistration.onBlur}
          />
        </FieldWrapper>

        <FieldWrapper label="Loan purpose" htmlFor="loan-purpose" error={errors.loanDetails?.purpose?.message?.toString()}>
          <SelectInput id="loan-purpose" {...register('loanDetails.purpose')}>
            <option value="">Select purpose</option>
            {purposes[loanType].map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </SelectInput>
        </FieldWrapper>
      </div>

      <FieldWrapper label="Referral code" htmlFor="loan-referral" error={errors.loanDetails?.referralCode?.message?.toString()}>
        <TextInput id="loan-referral" {...register('loanDetails.referralCode')} placeholder="Optional" />
      </FieldWrapper>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">Validation preview</p>
        <p className="mt-2">
          {loanType === 'business'
            ? 'Business loans require GST-enabled income validation and may request additional business documents later.'
            : loanType === 'home'
            ? 'Home loans are capped at 25 years tenure for younger applicants and require property details later.'
            : 'Personal loans are approved rapidly with streamlined KYC if income and age thresholds are satisfied.'}
        </p>
      </div>
    </div>
  )
}
