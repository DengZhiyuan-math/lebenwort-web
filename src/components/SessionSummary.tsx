import { Link } from 'react-router-dom'
import type { SessionSummaryStats } from '../domain/types'

interface SessionSummaryProps {
  summary: SessionSummaryStats
  sceneLabel: string
  onRestart: () => void
}

export function SessionSummary({ summary, sceneLabel, onRestart }: SessionSummaryProps) {
  return (
    <section className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{sceneLabel}学习完成</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">这一轮已经结束，错题已经记入复习列表。</p>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-md bg-white px-3 py-4">
          <div className="text-xs text-slate-500">总题数</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{summary.total}</div>
        </div>
        <div className="rounded-md bg-white px-3 py-4">
          <div className="text-xs text-slate-500">答对</div>
          <div className="mt-1 text-lg font-semibold text-emerald-700">{summary.correct}</div>
        </div>
        <div className="rounded-md bg-white px-3 py-4">
          <div className="text-xs text-slate-500">答错</div>
          <div className="mt-1 text-lg font-semibold text-rose-700">{summary.wrong}</div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onRestart}
          className="min-h-12 rounded-lg bg-emerald-600 px-4 py-3 text-base font-semibold text-white"
        >
          再来一轮
        </button>
        <Link
          to="/review"
          className="rounded-lg border border-slate-200 px-4 py-3 text-center text-base font-medium text-slate-700 no-underline"
        >
          去复习页
        </Link>
      </div>
    </section>
  )
}
