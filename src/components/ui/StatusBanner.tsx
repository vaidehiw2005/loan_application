interface StatusBannerProps {
  message: string
  intent?: 'info' | 'success' | 'error'
}

export const StatusBanner = ({ message, intent = 'info' }: StatusBannerProps) => {
  const classes =
    intent === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : intent === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-slate-200 bg-slate-50 text-slate-700'
  return (
    <div className={`rounded-[1.5rem] border px-4 py-3 text-sm ${classes}`} role="status">
      {message}
    </div>
  )
}

export default StatusBanner
