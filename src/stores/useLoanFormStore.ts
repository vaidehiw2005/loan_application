import { create } from 'zustand'
import type { LoanType } from '../types/loan'

interface LoanFormState {
  currentStepIndex: number
  loanType: LoanType
  coApplicantRequired: boolean
  isSaving: boolean
  lastSavedAt?: number
  setStepIndex: (index: number) => void
  setLoanType: (loanType: LoanType) => void
  setCoApplicantRequired: (required: boolean) => void
  setSaving: (saving: boolean) => void
  markSaved: () => void
}

export const useLoanFormStore = create<LoanFormState>((set) => ({
  currentStepIndex: 0,
  loanType: 'personal',
  coApplicantRequired: false,
  isSaving: false,
  setStepIndex: (index) => set({ currentStepIndex: index }),
  setLoanType: (loanType) => set({ loanType }),
  setCoApplicantRequired: (required) => set({ coApplicantRequired: required }),
  setSaving: (saving) => set({ isSaving: saving }),
  markSaved: () => set({ lastSavedAt: Date.now(), isSaving: false }),
}))
