export const LoadingSkeleton = ({ className = '' }: { className?: string }) => (
  <div className={`animate-pulse space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(148,163,184,0.2)] ${className}`}>
    <div className="h-8 w-2/5 rounded-full bg-slate-200" />
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="h-14 rounded-[1.25rem] bg-slate-200" />
      <div className="h-14 rounded-[1.25rem] bg-slate-200" />
    </div>
    <div className="h-5 w-1/2 rounded-full bg-slate-200" />
    <div className="grid gap-4">
      <div className="h-48 rounded-[1.5rem] bg-slate-200" />
      <div className="h-20 rounded-[1.5rem] bg-slate-200" />
    </div>
  </div>
)

export default LoadingSkeleton
