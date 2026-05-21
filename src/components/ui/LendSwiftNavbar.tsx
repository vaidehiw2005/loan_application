interface LendSwiftNavbarProps {
  isSaving: boolean
  lastSavedAt?: number | undefined
}

const formatRelativeTime = (timestamp: number) => {
  const delta = Math.max(0, Date.now() - timestamp)
  const minutes = Math.floor(delta / 60000)
  if (minutes < 1) return 'just now'
  if (minutes === 1) return '1 minute ago'
  if (minutes < 60) return `${minutes} minutes ago`
  const hours = Math.floor(minutes / 60)
  return hours === 1 ? '1 hour ago' : `${hours} hours ago`
}

export const LendSwiftNavbar = ({ isSaving, lastSavedAt }: LendSwiftNavbarProps) => {
  const saveStatus = isSaving
    ? 'Saving changes…'
    : lastSavedAt
    ? `Saved ${formatRelativeTime(lastSavedAt)}`
    : 'Auto-save active'

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white px-5 py-5 shadow-[0_22px_80px_-40px_rgba(148,163,184,0.25)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 text-xl font-semibold text-white shadow-lg shadow-sky-500/15">
            LS
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky-500/80">LendSwift</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Premium loan onboarding</h1>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">Secure application</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-inner" />
              Bank-grade encrypted
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">Auto-save status</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{saveStatus}</p>
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 shadow-[0_20px_80px_-60px_rgba(148,163,184,0.15)]">
        Your application is guided with intelligent onboarding and secure document collection for fast approval.
      </div>
    </div>
  )
}

export default LendSwiftNavbar
