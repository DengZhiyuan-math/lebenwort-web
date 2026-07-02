import type { PropsWithChildren } from 'react'
import { Link, useLocation } from 'react-router-dom'

export function AppShell({ children }: PropsWithChildren) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-4 text-slate-800">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[430px] flex-col rounded-lg bg-white shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
        <header className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <Link to="/" className="text-lg font-semibold text-slate-900 no-underline">
                LebenWort Web
              </Link>
              <p className="mt-1 text-sm text-slate-500">中文优先的德语生存词识别练习</p>
            </div>
            <nav className="flex items-center gap-2 text-sm">
              <Link
                to="/"
                className={`rounded-md px-3 py-2 no-underline ${
                  location.pathname === '/' ? 'bg-emerald-100 text-emerald-900' : 'text-slate-600'
                }`}
              >
                场景
              </Link>
              <Link
                to="/review"
                className={`rounded-md px-3 py-2 no-underline ${
                  location.pathname === '/review' ? 'bg-amber-100 text-amber-900' : 'text-slate-600'
                }`}
              >
                复习
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 px-5 py-5">{children}</main>
      </div>
    </div>
  )
}
