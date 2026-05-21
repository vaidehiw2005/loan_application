import { Suspense, useEffect, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { buildStepRegistry } from '../lib/stepRegistry'
import { loanApplicationSchema } from '../validation/schemas'
import { useLoanFormStore } from '../stores/useLoanFormStore'
import { useAutoSave } from '../hooks/useAutoSave'
import { useSessionResume } from '../hooks/useSessionResume'
import type { LoanApplicationFormValues } from '../validation/schemas'
import AppShell from './ui/AppShell'
import LendSwiftNavbar from './ui/LendSwiftNavbar'
import ProgressStepper from './ui/ProgressStepper'
import StepSidebar from './ui/StepSidebar'
import FormSection from './ui/FormSection'
import StickyActionBar from './ui/StickyActionBar'
import type { StepDefinition } from '../lib/stepRegistry'

const defaultValues: LoanApplicationFormValues = {
  loanDetails: {
    loanType: 'personal',
    amount: 250000,
    tenureYears: 5,
    purpose: '',
    referralCode: '',
  },
  personalInformation: {
    fullName: '',
    dob: '',
    age: 18,
    gender: 'male',
    maritalStatus: 'single',
    email: '',
    mobile: '',
    alternateMobile: '',
    emailVerified: false,
    mobileVerified: false,
  },
  kycVerification: {
    pan: '',
    panVerified: false,
    aadhaar: '',
    aadhaarVerified: false,
    consentAccepted: false,
  },
  addressInformation: {
    current: { pinCode: '', city: '', state: '', line1: '', line2: '', landmark: '' },
    sameAsPermanent: true,
    permanent: undefined,
  },
  employmentIncome: {
    employmentType: 'salaried',
    employerName: '',
    monthlySalary: 0,
    businessName: '',
    gstNumber: '',
    annualRevenue: 0,
    monthlyIncome: 0,
    additionalIncome: 0,
  },
  coApplicant: {
    required: false,
  },
  documents: {
    documents: [],
    applicationSignature: undefined,
  },
  reviewConsent: {
    agreeTerms: false,
    agreeCreditCheck: false,
    agreePolicy: false,
  },
}

export const Wizard = () => {
  const form = useForm<LoanApplicationFormValues>({
    resolver: zodResolver(loanApplicationSchema as any),
    defaultValues,
    mode: 'onBlur',
    criteriaMode: 'all',
  })

  const currentStepIndex = useLoanFormStore((state) => state.currentStepIndex)
  const setStepIndex = useLoanFormStore((state) => state.setStepIndex)
  const isSaving = useLoanFormStore((state) => state.isSaving)
  const lastSavedAt = useLoanFormStore((state) => state.lastSavedAt)
  const watchLoanType = form.watch('loanDetails.loanType')
  const watchCoApplicant = form.watch('coApplicant.required')

  const steps = useMemo(() => buildStepRegistry(watchLoanType, watchCoApplicant), [watchLoanType, watchCoApplicant])

  useEffect(() => {
    if (currentStepIndex >= steps.length) {
      setStepIndex(steps.length - 1)
    }
  }, [currentStepIndex, setStepIndex, steps.length])

  useAutoSave(form)
  useSessionResume(form)

  const activeStep = steps[currentStepIndex] ?? steps[0]
  const totalSteps = steps.length

  if (!activeStep) {
    return null
  }

  return (
    <FormProvider {...form}>
      <AppShell
        navbar={<LendSwiftNavbar isSaving={isSaving} lastSavedAt={lastSavedAt} />}
        top={<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><ProgressStepper steps={steps} activeIndex={currentStepIndex} onNavigate={(i) => setStepIndex(i)} /></div>}
        sidebar={<StepSidebar steps={steps as StepDefinition[]} activeIndex={currentStepIndex} onNavigate={(i) => setStepIndex(i)} />}
      >
        <div className="space-y-6">
          <FormSection title={activeStep.title} description={activeStep.description}>
            <Suspense
              fallback={
                <div className="min-h-[18rem] rounded-[1.5rem] border border-slate-200 bg-white/90 p-12 text-center text-slate-500 shadow-sm">
                  Loading step…
                </div>
              }
            >
              <activeStep.component />
            </Suspense>
          </FormSection>

          <StickyActionBar
            onBack={() => setStepIndex(Math.max(0, currentStepIndex - 1))}
            onNext={async () => {
              const valid = await form.trigger(activeStep.validationFields as Array<keyof LoanApplicationFormValues>)
              if (valid) setStepIndex(Math.min(steps.length - 1, currentStepIndex + 1))
            }}
            backDisabled={currentStepIndex === 0}
            nextDisabled={false}
            nextLabel={currentStepIndex < totalSteps - 1 ? 'Continue' : 'Submit application'}
            backLabel="Back"
          />
        </div>
      </AppShell>
    </FormProvider>
  )
}
