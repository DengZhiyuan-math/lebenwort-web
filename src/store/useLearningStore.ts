import { create } from 'zustand'
import { createEmptyProgress, updateProgressForAnswer } from '../domain/progressEngine'
import { answerCurrentWord, createLearningSession, getCurrentWord, getSessionSummary, isSessionComplete } from '../domain/sessionEngine'
import { getWordsForScene } from '../domain/wordpackLoader'
import type { LearningProgress, LearningSession, SceneId, SessionSummaryStats, VocabularyItem } from '../domain/types'
import { loadProgress, saveProgress } from '../storage/localProgressStorage'

interface FeedbackState {
  selectedChoiceIndex: number
  correctChoiceIndex: number
  isCorrect: boolean
}

interface LearningStore {
  progress: LearningProgress
  session: LearningSession | null
  displayedWord: VocabularyItem | null
  feedback: FeedbackState | null
  isAnswerLocked: boolean
  hydrateProgress: () => void
  startSceneSession: (sceneId: SceneId) => void
  submitAnswer: (selectedChoiceIndex: number) => void
  advanceAfterFeedback: () => void
  clearSession: () => void
  getCurrentWord: () => VocabularyItem | null
  getSessionSummary: () => SessionSummaryStats | null
}

const initialProgress = typeof window === 'undefined' ? createEmptyProgress() : loadProgress()

export const useLearningStore = create<LearningStore>((set, get) => ({
  progress: initialProgress,
  session: null,
  displayedWord: null,
  feedback: null,
  isAnswerLocked: false,
  hydrateProgress: () => {
    set({ progress: loadProgress() })
  },
  startSceneSession: (sceneId) => {
    const session = createLearningSession(sceneId, getWordsForScene(sceneId))
    set({
      session,
      displayedWord: getCurrentWord(session),
      feedback: null,
      isAnswerLocked: false,
    })
  },
  submitAnswer: (selectedChoiceIndex) => {
    const { session, progress, isAnswerLocked } = get()
    if (!session || isAnswerLocked) {
      return
    }

    const currentWord = getCurrentWord(session)
    if (!currentWord) {
      return
    }

    const isCorrect = currentWord.correctChoiceIndex === selectedChoiceIndex
    const nextProgress = updateProgressForAnswer(progress, currentWord.id, isCorrect)
    saveProgress(nextProgress)

    set({
      progress: nextProgress,
      session: answerCurrentWord(session, selectedChoiceIndex),
      displayedWord: currentWord,
      feedback: {
        selectedChoiceIndex,
        correctChoiceIndex: currentWord.correctChoiceIndex,
        isCorrect,
      },
      isAnswerLocked: true,
    })
  },
  advanceAfterFeedback: () => {
    const nextSession = get().session
    set({
      displayedWord: nextSession ? getCurrentWord(nextSession) : null,
      feedback: null,
      isAnswerLocked: false,
    })
  },
  clearSession: () => {
    set({
      session: null,
      displayedWord: null,
      feedback: null,
      isAnswerLocked: false,
    })
  },
  getCurrentWord: () => {
    return get().displayedWord
  },
  getSessionSummary: () => {
    const session = get().session
    if (!session || !isSessionComplete(session)) {
      return null
    }
    return getSessionSummary(session)
  },
}))
