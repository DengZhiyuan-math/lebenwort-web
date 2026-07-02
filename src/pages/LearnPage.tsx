import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { ProgressBar } from '../components/ProgressBar'
import { ResultToast } from '../components/ResultToast'
import { SessionSummary } from '../components/SessionSummary'
import { WordCard } from '../components/WordCard'
import { sceneMap } from '../content/scenes'
import type { SceneId } from '../domain/types'
import { useLearningStore } from '../store/useLearningStore'

const FEEDBACK_DELAY_MS = 900

export function LearnPage() {
  const { sceneId } = useParams()
  if (!sceneId || !(sceneId in sceneMap)) {
    return <Navigate to="/" replace />
  }

  const typedSceneId = sceneId as SceneId
  const scene = sceneMap[typedSceneId]
  const session = useLearningStore((state) => state.session)
  const feedback = useLearningStore((state) => state.feedback)
  const isAnswerLocked = useLearningStore((state) => state.isAnswerLocked)
  const startSceneSession = useLearningStore((state) => state.startSceneSession)
  const submitAnswer = useLearningStore((state) => state.submitAnswer)
  const advanceAfterFeedback = useLearningStore((state) => state.advanceAfterFeedback)
  const currentWord = useLearningStore((state) => state.getCurrentWord())
  const summary = useLearningStore((state) => state.getSessionSummary())

  useEffect(() => {
    if (!session || session.sceneId !== typedSceneId) {
      startSceneSession(typedSceneId)
    }
  }, [session, startSceneSession, typedSceneId])

  useEffect(() => {
    if (!feedback) {
      return
    }

    const timer = window.setTimeout(() => {
      advanceAfterFeedback()
    }, FEEDBACK_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [advanceAfterFeedback, feedback])

  if (!session || session.sceneId !== typedSceneId) {
    return null
  }

  if (summary && !feedback) {
    return (
      <SessionSummary
        summary={summary}
        sceneLabel={scene.titleZh}
        onRestart={() => startSceneSession(typedSceneId)}
      />
    )
  }

  if (!currentWord) {
    return null
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 text-sm text-slate-500">{scene.titleZh}</div>
        <h1 className="text-xl font-semibold text-slate-950">逐词识别练习</h1>
      </div>
      <ProgressBar current={session.currentIndex} total={session.queue.length} />
      <WordCard
        word={currentWord}
        feedback={feedback}
        isAnswerLocked={isAnswerLocked}
        onChoiceSelect={submitAnswer}
      />
      {feedback ? <ResultToast isCorrect={feedback.isCorrect} /> : null}
    </div>
  )
}
