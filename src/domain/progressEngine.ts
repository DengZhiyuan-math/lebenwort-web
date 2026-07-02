import type { LearningProgress, VocabularyItem, WordProgress } from './types'

const RECENT_RESULT_LIMIT = 10

export function createEmptyProgress(): LearningProgress {
  return {
    version: 1,
    words: {},
  }
}

export function getWordProgress(progress: LearningProgress, wordId: string): WordProgress {
  return (
    progress.words[wordId] ?? {
      wordId,
      seenCount: 0,
      correctCount: 0,
      wrongCount: 0,
      mastery: 0,
      lastSeenAt: null,
      recentResults: [],
    }
  )
}

export function calculateMastery(record: Omit<WordProgress, 'mastery'>): 0 | 1 | 2 | 3 {
  if (record.seenCount === 0) {
    return 0
  }
  const latestThree = record.recentResults.slice(-3)
  if (
    record.correctCount >= 5 &&
    latestThree.length === 3 &&
    latestThree.every(Boolean)
  ) {
    return 3
  }
  if (record.correctCount >= 3 && record.wrongCount <= 1) {
    return 2
  }
  if (record.correctCount >= 1) {
    return 1
  }
  return 0
}

export function updateProgressForAnswer(
  progress: LearningProgress,
  wordId: string,
  isCorrect: boolean,
  seenAt = new Date().toISOString(),
): LearningProgress {
  const current = getWordProgress(progress, wordId)
  const nextBase = {
    ...current,
    seenCount: current.seenCount + 1,
    correctCount: current.correctCount + (isCorrect ? 1 : 0),
    wrongCount: current.wrongCount + (isCorrect ? 0 : 1),
    lastSeenAt: seenAt,
    recentResults: current.recentResults.concat(isCorrect).slice(-RECENT_RESULT_LIMIT),
  }

  return {
    ...progress,
    words: {
      ...progress.words,
      [wordId]: {
        ...nextBase,
        mastery: calculateMastery(nextBase),
      },
    },
  }
}

export function getSceneProgressStats(progress: LearningProgress, words: VocabularyItem[]) {
  return {
    totalCount: words.length,
    learnedCount: words.filter((word) => getWordProgress(progress, word.id).seenCount > 0).length,
    masteredCount: words.filter((word) => getWordProgress(progress, word.id).mastery >= 3).length,
  }
}

export function getReviewWords(progress: LearningProgress, words: VocabularyItem[]): VocabularyItem[] {
  return words
    .filter((word) => {
      const itemProgress = getWordProgress(progress, word.id)
      return itemProgress.wrongCount > 0 || itemProgress.mastery < 2
    })
    .sort((left, right) => {
      const leftProgress = getWordProgress(progress, left.id)
      const rightProgress = getWordProgress(progress, right.id)
      if (leftProgress.mastery !== rightProgress.mastery) {
        return leftProgress.mastery - rightProgress.mastery
      }
      if (leftProgress.wrongCount !== rightProgress.wrongCount) {
        return rightProgress.wrongCount - leftProgress.wrongCount
      }
      return left.priority - right.priority
    })
}
