import { createEmptyProgress } from '../domain/progressEngine'
import type { LearningProgress } from '../domain/types'

export const LOCAL_PROGRESS_KEY = 'lebenwort.progress.v1'

export function loadProgress(): LearningProgress {
  if (typeof window === 'undefined') {
    return createEmptyProgress()
  }

  try {
    const raw = window.localStorage.getItem(LOCAL_PROGRESS_KEY)
    if (!raw) {
      return createEmptyProgress()
    }

    const parsed = JSON.parse(raw) as LearningProgress
    if (parsed.version !== 1 || typeof parsed.words !== 'object' || parsed.words === null) {
      return createEmptyProgress()
    }

    return parsed
  } catch {
    return createEmptyProgress()
  }
}

export function saveProgress(progress: LearningProgress) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(progress))
}
