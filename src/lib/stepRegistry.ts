import { lazy, LazyExoticComponent } from 'react'
import type { LoanType } from '../types/loan'

export interface StepDefinition {
  id: string
  title: string
  description: string
  component: LazyExoticComponent<() => JSX.Element>
  validationFields: string[]
  hidden?: boolean
}

const LoanDetailsStep = lazy(() => import('../steps/LoanDetailsStep'))
const PersonalInfoStep = lazy(() => import('../steps/PersonalInfoStep'))
const KycStep = lazy(() => import('../steps/KycStep'))
const AddressStep = lazy(() => import('../steps/AddressStep'))
const EmploymentStep = lazy(() => import('../steps/EmploymentStep'))
const CoApplicantStep = lazy(() => import('../steps/CoApplicantStep'))
const DocumentsStep = lazy(() => import('../steps/DocumentsStep'))
const ReviewSubmitStep = lazy(() => import('../steps/ReviewSubmitStep'))

export const buildStepRegistry = (loanType: LoanType, coApplicantRequired: boolean): StepDefinition[] => {
  const registry: StepDefinition[] = [
    {
      id: 'loan-details',
      title: 'Loan Details',
      description: 'Select loan type, amount, tenure and purpose',
      component: LoanDetailsStep,
      validationFields: ['loanDetails'],
    },
    {
      id: 'personal-info',
      title: 'Personal Information',
      description: 'Verify identity and contact details',
      component: PersonalInfoStep,
      validationFields: ['personalInformation'],
    },
    {
      id: 'kyc',
      title: 'KYC Verification',
      description: 'Secure PAN and Aadhaar verification',
      component: KycStep,
      validationFields: ['kycVerification'],
    },
    {
      id: 'address',
      title: 'Address Information',
      description: 'Enter current and permanent address',
      component: AddressStep,
      validationFields: ['addressInformation'],
    },
    {
      id: 'employment',
      title: 'Employment & Income',
      description: 'Capture income details and affordability',
      component: EmploymentStep,
      validationFields: ['employmentIncome'],
    },
  ]

  if (coApplicantRequired) {
    registry.push({
      id: 'co-applicant',
      title: 'Co-Applicant',
      description: 'Add co-applicant details and consent',
      component: CoApplicantStep,
      validationFields: ['coApplicant'],
    })
  }

  registry.push(
    {
      id: 'documents',
      title: 'Documents & E-Sign',
      description: 'Upload documents and sign digitally',
      component: DocumentsStep,
      validationFields: ['documents'],
    },
    {
      id: 'review',
      title: 'Review & Submit',
      description: 'Confirm application summary and submit',
      component: ReviewSubmitStep,
      validationFields: ['reviewConsent'],
    },
  )

  return registry
}
