interface VerificationBadgeProps {
  verified?: boolean
  label?: string
}

export const VerificationBadge = ({ verified = false, label = 'Verified' }: VerificationBadgeProps) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
      verified
        ? 'border-emerald-200/70 bg-emerald-50 text-emerald-700'
        : 'border-slate-200 bg-slate-100 text-slate-600'
    }`}
  >
    <span className={`h-2.5 w-2.5 rounded-full ${verified ? 'bg-emerald-500' : 'bg-slate-400'}`} />
    {label}
  </span>
)

export default VerificationBadge
