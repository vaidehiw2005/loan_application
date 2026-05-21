import type { StepDefinition } from '../../lib/stepRegistry'

interface StepSidebarProps {
  steps: StepDefinition[]
  activeIndex: number
  onNavigate: (index: number) => void
}

export const StepSidebar = ({ steps, activeIndex, onNavigate }: StepSidebarProps) => {
  return (
    <div className="sticky top-6 space-y-4">
      <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_30px_80px_-60px_rgba(148,163,184,0.25)]">
        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-500">Onboarding</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Your secure application path with guided steps and instant progress feedback.</p>
      </div>

      <nav aria-label="Steps" className="space-y-3">
        {steps.map((s, i) => {
          const completed = i < activeIndex
          const active = i === activeIndex
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onNavigate(i)}
              aria-current={active ? 'step' : undefined}
              className={`group w-full rounded-[1.5rem] border px-4 py-4 text-left transition duration-200 ${
                active
                  ? 'border-sky-400/60 bg-sky-50 text-slate-900 shadow-[0_18px_60px_-44px_rgba(56,189,248,0.25)]'
                  : completed
                  ? 'border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold leading-6 text-current">{s.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {completed ? 'Completed' : active ? 'Current step' : 'Up next'}
                  </p>
                </div>
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold ${
                  active
                    ? 'bg-blue-500 text-white'
                    : completed
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {i + 1}
                </span>
              </div>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default StepSidebar
