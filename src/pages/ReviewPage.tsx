import { Link } from 'react-router-dom'
import { scenes } from '../content/scenes'
import { getReviewWords, getWordProgress } from '../domain/progressEngine'
import { getAllWords } from '../domain/wordpackLoader'
import { useLearningStore } from '../store/useLearningStore'

export function ReviewPage() {
  const progress = useLearningStore((state) => state.progress)
  const reviewWords = getReviewWords(progress, getAllWords())

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-2xl font-semibold text-slate-950">复习清单</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          这里会收集答错过的词，或者掌握度还不够稳定的词。
        </p>
      </section>

      {reviewWords.length === 0 ? (
        <section className="rounded-lg border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm">
          当前没有需要优先复习的词。可以回到场景页继续练习。
        </section>
      ) : (
        <section className="space-y-3">
          {reviewWords.map((word) => {
            const itemProgress = getWordProgress(progress, word.id)
            return (
              <article key={word.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xl font-semibold text-slate-900">{word.word}</div>
                    <div className="mt-1 text-sm text-slate-600">{word.meaningZh}</div>
                  </div>
                  <div className="rounded-md bg-slate-100 px-3 py-2 text-right">
                    <div className="text-xs text-slate-500">掌握度</div>
                    <div className="text-base font-semibold text-slate-900">{itemProgress.mastery}</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                  <div className="rounded-md bg-slate-50 px-3 py-2">
                    <div className="text-slate-500">见过</div>
                    <div className="mt-1 font-semibold text-slate-900">{itemProgress.seenCount}</div>
                  </div>
                  <div className="rounded-md bg-slate-50 px-3 py-2">
                    <div className="text-slate-500">答对</div>
                    <div className="mt-1 font-semibold text-emerald-700">{itemProgress.correctCount}</div>
                  </div>
                  <div className="rounded-md bg-slate-50 px-3 py-2">
                    <div className="text-slate-500">答错</div>
                    <div className="mt-1 font-semibold text-rose-700">{itemProgress.wrongCount}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{word.memoryHintZh}</p>
              </article>
            )
          })}
        </section>
      )}

      <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="text-sm font-medium text-slate-600">继续练习</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {scenes.map((scene) => (
            <Link
              key={scene.id}
              to={`/scenes/${scene.id}`}
              className="rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-700 no-underline shadow-sm"
            >
              {scene.titleZh}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
