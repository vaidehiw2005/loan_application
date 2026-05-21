interface StickyActionBarProps {
  onBack: () => void
  onNext: () => void
  backDisabled?: boolean
  nextDisabled?: boolean
  nextLabel?: string
  backLabel?: string
}

export const StickyActionBar = ({ onBack, onNext, backDisabled = false, nextDisabled = false, nextLabel = 'Next', backLabel = 'Back' }: StickyActionBarProps) => {
  return (
    <div className="sticky bottom-0 z-50 bg-white/95 border-t border-slate-200 backdrop-blur-xl px-4 py-4 sm:static sm:px-0 sm:py-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 rounded-[2rem] border border-slate-200 bg-white px-4 py-4 shadow-[0_24px_80px_-48px_rgba(148,163,184,0.2)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5">
        <button
          type="button"
          onClick={onBack}
          disabled={backDisabled}
          className="inline-flex items-center justify-center rounded-3xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {backLabel}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/15 transition hover:from-sky-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  )
}

export default StickyActionBar
