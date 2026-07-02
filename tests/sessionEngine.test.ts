import { describe, expect, it } from 'vitest'
import { answerCurrentWord, createLearningSession, getSessionSummary, isSessionComplete } from '../src/domain/sessionEngine'
import type { VocabularyItem } from '../src/domain/types'

function buildWord(id: string, correctChoiceIndex = 0): VocabularyItem {
  return {
    id,
    sceneId: 'doctor',
    word: id,
    meaningZh: `${id}-zh`,
    parts: [{ text: id, meaningZh: id }],
    memoryHintZh: 'hint',
    example: { de: 'de', zh: 'zh' },
    choices: [`${id}-zh`, 'a', 'b', 'c'],
    correctChoiceIndex,
    priority: 1,
    tags: ['tag'],
  }
}

describe('sessionEngine', () => {
  it('re-inserts a wrong answer later in the queue', () => {
    const words = ['w1', 'w2', 'w3', 'w4'].map((id) => buildWord(id))
    const session = createLearningSession('doctor', words, 4)

    const nextSession = answerCurrentWord(session, 1)

    expect(nextSession.queue.map((word) => word.id)).toEqual(['w1', 'w2', 'w3', 'w4', 'w1'])
    expect(nextSession.currentIndex).toBe(1)
  })

  it('does not insert duplicate retries when the same word is already later in the queue', () => {
    const duplicatedWord = buildWord('w1')
    const words = [duplicatedWord, buildWord('w2'), duplicatedWord, buildWord('w3')]
    const session = createLearningSession('doctor', words, 4)

    const nextSession = answerCurrentWord(session, 2)

    expect(nextSession.queue.map((word) => word.id)).toEqual(['w1', 'w2', 'w1', 'w3'])
  })

  it('completes the session and summarizes right and wrong counts', () => {
    let session = createLearningSession('supermarket', [buildWord('w1'), buildWord('w2')], 2)

    session = answerCurrentWord(session, 0)
    session = answerCurrentWord(session, 1)
    session = answerCurrentWord(session, 0)

    expect(isSessionComplete(session)).toBe(true)
    expect(getSessionSummary(session)).toEqual({
      total: 3,
      correct: 2,
      wrong: 1,
    })
  })
})
