export type LoanType = 'personal' | 'home' | 'business'
export type Gender = 'male' | 'female' | 'other'
export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed'
export type EmploymentType = 'salaried' | 'selfEmployed' | 'businessOwner'
export type Relationship = 'spouse' | 'parent' | 'child' | 'sibling' | 'partner' | 'other'

export interface LoanDetails {
  loanType: LoanType
  amount: number
  tenureYears: number
  purpose: string
  referralCode?: string
}

export interface PersonalInformation {
  fullName: string
  dob: string
  age: number
  gender: Gender
  maritalStatus: MaritalStatus
  email: string
  mobile: string
  alternateMobile?: string
  otpSentAt?: string
  otpCode?: string
  emailVerified: boolean
  mobileVerified: boolean
}

export interface KycVerification {
  pan: string
  panVerified: boolean
  aadhaar: string
  aadhaarVerified: boolean
  consentAccepted: boolean
  passportNumber?: string
}

export interface AddressPayload {
  pinCode: string
  city: string
  state: string
  line1: string
  line2?: string
  landmark?: string
}

export interface AddressInformation {
  current: AddressPayload
  sameAsPermanent: boolean
  permanent?: AddressPayload
}

export interface EmploymentIncome {
  employmentType: EmploymentType
  employerName?: string
  monthlySalary?: number
  businessName?: string
  gstNumber?: string
  annualRevenue?: number
  monthlyIncome: number
  additionalIncome?: number
}

export interface CoApplicant {
  required: boolean
  fullName?: string
  relationship?: Relationship
  pan?: string
  income?: number
  consentAccepted?: boolean
}

export interface DocumentUploadState {
  id: string
  name: string
  fileType: string
  size: number
  previewUrl?: string
  status: 'pending' | 'uploading' | 'ready' | 'failed'
  progress: number
  errorMessage?: string
}

export interface DocumentAndSignature {
  documents: DocumentUploadState[]
  applicationSignature?: string
}

export interface ReviewConsent {
  agreeTerms: boolean
  agreeCreditCheck: boolean
  agreePolicy: boolean
}

export interface LoanApplicationPayload {
  loanDetails: LoanDetails
  personalInformation: PersonalInformation
  kycVerification: KycVerification
  addressInformation: AddressInformation
  employmentIncome: EmploymentIncome
  coApplicant: CoApplicant
  documents: DocumentAndSignature
  reviewConsent: ReviewConsent
}
