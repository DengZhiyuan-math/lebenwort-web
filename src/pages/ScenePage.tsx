import { Link, Navigate, useParams } from 'react-router-dom'
import { sceneMap } from '../content/scenes'
import { getSceneProgressStats } from '../domain/progressEngine'
import { getWordsForScene } from '../domain/wordpackLoader'
import type { SceneId } from '../domain/types'
import { useLearningStore } from '../store/useLearningStore'

export function ScenePage() {
  const { sceneId } = useParams()
  if (!sceneId || !(sceneId in sceneMap)) {
    return <Navigate to="/" replace />
  }

  const typedSceneId = sceneId as SceneId
  const scene = sceneMap[typedSceneId]
  const words = getWordsForScene(typedSceneId)
  const progress = useLearningStore((state) => state.progress)
  const startSceneSession = useLearningStore((state) => state.startSceneSession)
  const stats = getSceneProgressStats(progress, words)

  return (
    <div className="space-y-5">
      <Link to="/" className="text-sm font-medium text-slate-500 no-underline">
        返回场景列表
      </Link>

      <section className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h1 className="text-2xl font-semibold text-slate-950">{scene.titleZh}</h1>
        <p className="mt-2 text-sm text-slate-500">{scene.subtitleDe}</p>
        <p className="mt-4 text-sm leading-6 text-slate-600">{scene.descriptionZh}</p>
      </section>

      <section className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-white px-3 py-4 shadow-sm">
          <div className="text-xs text-slate-500">总词数</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{stats.totalCount}</div>
        </div>
        <div className="rounded-lg bg-white px-3 py-4 shadow-sm">
          <div className="text-xs text-slate-500">已学</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{stats.learnedCount}</div>
        </div>
        <div className="rounded-lg bg-white px-3 py-4 shadow-sm">
          <div className="text-xs text-slate-500">已掌握</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{stats.masteredCount}</div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="text-sm text-slate-500">本轮内容</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {words.map((word) => (
            <span key={word.id} className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-700">
              {word.word}
            </span>
          ))}
        </div>
      </section>

      <Link
        to={`/learn/${typedSceneId}`}
        onClick={() => startSceneSession(typedSceneId)}
        className="block min-h-12 rounded-lg bg-emerald-600 px-4 py-3 text-center text-base font-semibold text-white no-underline"
      >
        开始学习
      </Link>
    </div>
  )
}
