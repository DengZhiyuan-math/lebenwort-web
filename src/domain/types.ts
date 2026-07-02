export type SceneId = 'doctor' | 'supermarket'

export interface SceneDefinition {
  id: SceneId
  titleZh: string
  subtitleDe: string
  descriptionZh: string
}

export interface WordPart {
  text: string
  meaningZh: string
}

export interface WordExample {
  de: string
  zh: string
}

export interface VocabularyItem {
  id: string
  sceneId: SceneId
  word: string
  meaningZh: string
  parts: WordPart[]
  memoryHintZh: string
  example: WordExample
  choices: string[]
  correctChoiceIndex: number
  priority: number
  tags: string[]
}

export interface WordProgress {
  wordId: string
  seenCount: number
  correctCount: number
  wrongCount: number
  mastery: 0 | 1 | 2 | 3
  lastSeenAt: string | null
  recentResults: boolean[]
}

export interface LearningProgress {
  version: 1
  words: Record<string, WordProgress>
}

export interface SessionAnswerRecord {
  wordId: string
  selectedChoiceIndex: number
  isCorrect: boolean
}

export interface LearningSession {
  sceneId: SceneId
  queue: VocabularyItem[]
  currentIndex: number
  answers: SessionAnswerRecord[]
}

export interface SessionSummaryStats {
  total: number
  correct: number
  wrong: number
}
