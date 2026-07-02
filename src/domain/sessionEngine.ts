import type {
  LearningSession,
  SceneId,
  SessionAnswerRecord,
  SessionSummaryStats,
  VocabularyItem,
} from './types'

export const DEFAULT_SESSION_SIZE = 10
const WRONG_REINSERT_OFFSET = 3

export function createLearningSession(
  sceneId: SceneId,
  words: VocabularyItem[],
  sessionSize = DEFAULT_SESSION_SIZE,
): LearningSession {
  return {
    sceneId,
    queue: words.slice(0, sessionSize),
    currentIndex: 0,
    answers: [],
  }
}

export function getCurrentWord(session: LearningSession): VocabularyItem | null {
  return session.queue[session.currentIndex] ?? null
}

export function answerCurrentWord(
  session: LearningSession,
  selectedChoiceIndex: number,
): LearningSession {
  const currentWord = getCurrentWord(session)
  if (!currentWord) {
    return session
  }

  const isCorrect = currentWord.correctChoiceIndex === selectedChoiceIndex
  const answers = session.answers.concat({
    wordId: currentWord.id,
    selectedChoiceIndex,
    isCorrect,
  } satisfies SessionAnswerRecord)

  const queue = session.queue.slice()
  if (!isCorrect) {
    const laterQueue = queue.slice(session.currentIndex + 1)
    const alreadyScheduled = laterQueue.some((item) => item.id === currentWord.id)
    if (!alreadyScheduled) {
      const insertIndex = Math.min(session.currentIndex + WRONG_REINSERT_OFFSET + 1, queue.length)
      queue.splice(insertIndex, 0, currentWord)
    }
  }

  return {
    ...session,
    queue,
    currentIndex: session.currentIndex + 1,
    answers,
  }
}

export function isSessionComplete(session: LearningSession): boolean {
  return session.currentIndex >= session.queue.length
}

export function getSessionSummary(session: LearningSession): SessionSummaryStats {
  const correct = session.answers.filter((answer) => answer.isCorrect).length
  return {
    total: session.answers.length,
    correct,
    wrong: session.answers.length - correct,
  }
}
