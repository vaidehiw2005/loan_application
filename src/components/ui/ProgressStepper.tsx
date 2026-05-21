import type { StepDefinition } from '../../lib/stepRegistry'

interface ProgressStepperProps {
  steps: Pick<StepDefinition, 'id' | 'title'>[]
  activeIndex: number
  onNavigate?: (i: number) => void
}

export const ProgressStepper = ({ steps, activeIndex, onNavigate }: ProgressStepperProps) => {
  const percent = Math.round((activeIndex / Math.max(1, steps.length - 1)) * 100)

  return (
    <div className="mb-6">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-500">Application progress</p>
        <p className="text-sm text-slate-600">Step {activeIndex + 1} of {steps.length}</p>
      </div>

      <div className="overflow-x-auto pb-3">
        <div className="flex min-w-max items-center gap-3">
          {steps.map((s, i) => {
            const completed = i < activeIndex
            const active = i === activeIndex
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate?.(i)}
                aria-current={active ? 'step' : undefined}
                className={`group flex min-w-[10rem] cursor-pointer items-center gap-3 rounded-3xl border px-4 py-3 text-left transition-all duration-200 ${
                  active
                    ? 'border-sky-400/60 bg-sky-50 text-slate-900 shadow-[0_18px_60px_-44px_rgba(56,189,248,0.3)]'
                    : completed
                    ? 'border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${
                  active
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/15'
                    : completed
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {completed ? '✓' : i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-5 text-current">{s.title}</p>
                  <p className="text-xs text-slate-500">{completed ? 'Completed' : active ? 'In progress' : 'Upcoming'}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sky-500 to-blue-500 transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default ProgressStepper
