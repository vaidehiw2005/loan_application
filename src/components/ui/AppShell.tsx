import React from 'react'

interface AppShellProps {
  children: React.ReactNode
  sidebar?: React.ReactNode
  top?: React.ReactNode
  navbar?: React.ReactNode
}

export const AppShell = ({ children, sidebar, top, navbar }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      {navbar ? <div className="border-b border-slate-200 bg-white/95 backdrop-blur-xl">{navbar}</div> : null}

      {top ? <div className="border-b border-slate-200 bg-slate-50/95">{top}</div> : null}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-start lg:gap-8">
          {sidebar ? (
            <aside className="hidden lg:block lg:w-80 xl:w-72">{sidebar}</aside>
          ) : null}
          <div className="flex-1">{children}</div>
        </div>
      </main>
    </div>
  )
}

export default AppShell
