import { SceneCard } from '../components/SceneCard'
import { scenes } from '../content/scenes'
import { getSceneProgressStats } from '../domain/progressEngine'
import { getWordsForScene } from '../domain/wordpackLoader'
import { useLearningStore } from '../store/useLearningStore'

export function HomePage() {
  const progress = useLearningStore((state) => state.progress)

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-2xl font-semibold text-slate-950">选择一个生活场景</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          每次先认词，再用四选一确认中文意思，建立真实场景下的识别反应。
        </p>
      </section>

      <section className="space-y-4">
        {scenes.map((scene) => {
          const stats = getSceneProgressStats(progress, getWordsForScene(scene.id))
          return (
            <SceneCard
              key={scene.id}
              scene={scene}
              totalCount={stats.totalCount}
              learnedCount={stats.learnedCount}
              masteredCount={stats.masteredCount}
            />
          )
        })}
      </section>
    </div>
  )
}
