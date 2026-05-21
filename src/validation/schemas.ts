import { z } from 'zod'
import {
  isValidAadhaar,
  isValidGst,
  isValidPan,
} from './helpers'
import type {
  CoApplicant,
  EmploymentIncome,
  KycVerification,
  LoanApplicationPayload,
  LoanDetails,
  PersonalInformation,
  AddressInformation,
  DocumentAndSignature,
  ReviewConsent,
} from '../types/loan'

const loanTypes = z.enum(['personal', 'home', 'business'])
const genderEnum = z.enum(['male', 'female', 'other'])
const maritalStatusEnum = z.enum(['single', 'married', 'divorced', 'widowed'])
const employmentEnum = z.enum(['salaried', 'selfEmployed', 'businessOwner'])
const relationshipEnum = z.enum(['spouse', 'parent', 'child', 'sibling', 'partner', 'other'])

const amountSchema = z
  .number()
  .min(10000, 'Minimum loan amount is ₹10,000')
  .max(50000000, 'Maximum loan amount is ₹5 Cr')

export const loanDetailsSchema = z.object({
  loanType: loanTypes,
  amount: amountSchema,
  tenureYears: z.number().min(1, 'Choose at least 1 year').max(30, 'Maximum 30 years'),
  purpose: z.string().min(5, 'Loan purpose is required'),
  referralCode: z.string().max(12).optional(),
})

export const personalInformationSchema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  dob: z.string().refine((value) => {
    const date = new Date(value)
    return !Number.isNaN(date.getTime())
  }, 'Enter a valid birth date'),
  age: z.number().min(18, 'Applicant must be at least 18 years old').max(70, 'Maximum applicant age is 70'),
  gender: genderEnum,
  maritalStatus: maritalStatusEnum,
  email: z.string().email('Enter a valid email address'),
  mobile: z.string().min(10, 'Enter a 10-digit mobile number'),
  alternateMobile: z.string().min(10, 'Enter a 10-digit mobile number').optional(),
  otpSentAt: z.string().optional(),
  otpCode: z.string().optional(),
  emailVerified: z.boolean().default(false),
  mobileVerified: z.boolean().default(false),
})

export const kycVerificationSchema = z.object({
  pan: z
    .string()
    .min(10, 'Enter a valid PAN')
    .max(10, 'Enter a valid PAN')
    .refine((value) => isValidPan(value), 'PAN format is invalid'),
  panVerified: z.boolean().default(false),
  aadhaar: z.string().min(12, 'Enter a valid Aadhaar number').max(14).refine((value) => isValidAadhaar(value), 'Aadhaar checksum failed'),
  aadhaarVerified: z.boolean().default(false),
  consentAccepted: z.boolean().refine(Boolean, 'Consent is required'),
  passportNumber: z.string().optional(),
})

const addressPayloadSchema = z.object({
  pinCode: z.string().length(6, 'PIN code must be 6 digits'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  line1: z.string().min(5, 'Street address is required'),
  line2: z.string().max(80).optional(),
  landmark: z.string().max(80).optional(),
})

export const addressInformationSchema = z.object({
  current: addressPayloadSchema,
  sameAsPermanent: z.boolean(),
  permanent: addressPayloadSchema.optional(),
})

export const employmentIncomeSchema = z.discriminatedUnion('employmentType', [
  z.object({
    employmentType: z.literal('salaried'),
    employerName: z.string().min(3, 'Employer name is required'),
    monthlySalary: z.number().min(15000, 'Salary must be at least ₹15,000'),
    businessName: z.string().optional(),
    gstNumber: z.string().optional(),
    annualRevenue: z.number().optional(),
    monthlyIncome: z.number().min(15000, 'Total monthly income is required'),
    additionalIncome: z.number().min(0).optional(),
  }),
  z.object({
    employmentType: z.literal('selfEmployed'),
    employerName: z.string().optional(),
    monthlySalary: z.number().optional(),
    businessName: z.string().min(3, 'Business name is required'),
    gstNumber: z.string().min(15, 'GST must be valid').refine((value) => isValidGst(value), 'GST format is invalid'),
    annualRevenue: z.number().min(300000, 'Revenue must be at least ₹3 Lakh'),
    monthlyIncome: z.number().min(15000, 'Total monthly income is required'),
    additionalIncome: z.number().min(0).optional(),
  }),
  z.object({
    employmentType: z.literal('businessOwner'),
    employerName: z.string().optional(),
    monthlySalary: z.number().optional(),
    businessName: z.string().min(3, 'Business name is required'),
    gstNumber: z.string().min(15, 'GST must be valid').refine((value) => isValidGst(value), 'GST format is invalid'),
    annualRevenue: z.number().min(600000, 'Revenue must be at least ₹6 Lakh'),
    monthlyIncome: z.number().min(25000, 'Total monthly income is required'),
    additionalIncome: z.number().min(0).optional(),
  }),
])

export const coApplicantSchema = z.object({
  required: z.boolean(),
  fullName: z.string().min(3, 'Full name is required').optional(),
  relationship: relationshipEnum.optional(),
  pan: z.string().optional().refine((value) => !value || isValidPan(value), 'PAN is invalid'),
  income: z.number().min(5000, 'Income must be at least ₹5,000').optional(),
  consentAccepted: z.boolean().optional(),
})

export const documentUploadSchema = z.object({
  documents: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        fileType: z.string(),
        size: z.number(),
        previewUrl: z.string().optional(),
        status: z.enum(['pending', 'uploading', 'ready', 'failed']),
        progress: z.number().min(0).max(100),
        errorMessage: z.string().optional(),
      }),
    )
    .min(1, 'Upload at least one document'),
  applicationSignature: z.string().min(10, 'Signature is required').optional(),
})

export const reviewConsentSchema = z.object({
  agreeTerms: z.boolean().refine(Boolean, 'You must agree to terms'),
  agreeCreditCheck: z.boolean().refine(Boolean, 'Credit check consent is required'),
  agreePolicy: z.boolean().refine(Boolean, 'Policy agreement is required'),
})

export const loanApplicationSchema = z
  .object({
    loanDetails: loanDetailsSchema,
    personalInformation: personalInformationSchema,
    kycVerification: kycVerificationSchema,
    addressInformation: addressInformationSchema,
    employmentIncome: employmentIncomeSchema,
    coApplicant: coApplicantSchema,
    documents: documentUploadSchema,
    reviewConsent: reviewConsentSchema,
  })
  .superRefine((value, ctx) => {
    const age = value.personalInformation.age
    if (age < 21 && value.loanDetails.tenureYears > 10) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['loanDetails', 'tenureYears'],
        message: 'Applicants under 21 may not choose tenure beyond 10 years',
      })
    }

    const estimatedEmi = Math.round((value.loanDetails.amount / (value.loanDetails.tenureYears * 12)) * 1.05)
    const monthlyIncome = value.employmentIncome.monthlyIncome + (value.employmentIncome.additionalIncome ?? 0)
    if (monthlyIncome && estimatedEmi > monthlyIncome * 0.55) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['employmentIncome', 'monthlyIncome'],
        message: 'EMI exceeds 55% of combined monthly income',
      })
    }

    if (value.coApplicant.required) {
      if (!value.coApplicant.fullName || !value.coApplicant.pan || !value.coApplicant.income) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['coApplicant'],
          message: 'Co-applicant details are required when selected',
        })
      }
    }
  })

export type LoanApplicationSchema = z.infer<typeof loanApplicationSchema>
export type LoanApplicationFormValues = LoanApplicationSchema
