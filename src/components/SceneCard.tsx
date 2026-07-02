import { Link } from 'react-router-dom'
import type { SceneDefinition } from '../domain/types'

interface SceneCardProps {
  scene: SceneDefinition
  totalCount: number
  learnedCount: number
  masteredCount: number
}

export function SceneCard({ scene, totalCount, learnedCount, masteredCount }: SceneCardProps) {
  return (
    <Link
      to={`/scenes/${scene.id}`}
      className="block rounded-lg border border-slate-200 bg-slate-50 p-4 no-underline transition hover:border-emerald-300 hover:bg-emerald-50"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{scene.titleZh}</h2>
          <p className="mt-1 text-sm text-slate-500">{scene.subtitleDe}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{scene.descriptionZh}</p>
        </div>
        <div className="rounded-md bg-white px-3 py-2 text-right shadow-sm">
          <div className="text-xs text-slate-500">总词数</div>
          <div className="text-lg font-semibold text-slate-900">{totalCount}</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md bg-white px-3 py-3">
          <div className="text-slate-500">已学</div>
          <div className="mt-1 text-base font-semibold text-slate-900">{learnedCount}</div>
        </div>
        <div className="rounded-md bg-white px-3 py-3">
          <div className="text-slate-500">已掌握</div>
          <div className="mt-1 text-base font-semibold text-slate-900">{masteredCount}</div>
        </div>
      </div>
    </Link>
  )
}
