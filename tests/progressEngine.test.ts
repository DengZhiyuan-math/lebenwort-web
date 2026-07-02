import { describe, expect, it } from 'vitest'
import { calculateMastery, createEmptyProgress, getReviewWords, updateProgressForAnswer } from '../src/domain/progressEngine'
import type { VocabularyItem } from '../src/domain/types'

const words: VocabularyItem[] = [
  {
    id: 'doctor-arzt',
    sceneId: 'doctor',
    word: 'Arzt',
    meaningZh: '医生',
    parts: [{ text: 'Arzt', meaningZh: '医生' }],
    memoryHintZh: 'hint',
    example: { de: 'de', zh: 'zh' },
    choices: ['医生', '医院', '药店', '预约'],
    correctChoiceIndex: 0,
    priority: 1,
    tags: ['medical'],
  },
  {
    id: 'doctor-fieber',
    sceneId: 'doctor',
    word: 'Fieber',
    meaningZh: '发烧',
    parts: [{ text: 'Fieber', meaningZh: '发烧' }],
    memoryHintZh: 'hint',
    example: { de: 'de', zh: 'zh' },
    choices: ['发烧', '医院', '药店', '预约'],
    correctChoiceIndex: 0,
    priority: 2,
    tags: ['medical'],
  },
]

describe('progressEngine', () => {
  it('promotes mastery according to the requested rules', () => {
    let progress = createEmptyProgress()
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true, '2026-05-13T10:00:00.000Z')
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true, '2026-05-13T10:01:00.000Z')
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true, '2026-05-13T10:02:00.000Z')
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true, '2026-05-13T10:03:00.000Z')
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true, '2026-05-13T10:04:00.000Z')

    expect(progress.words['doctor-arzt']?.mastery).toBe(3)
  })

  it('keeps mastery below 2 when too many wrong answers exist', () => {
    const mastery = calculateMastery({
      wordId: 'doctor-fieber',
      seenCount: 4,
      correctCount: 3,
      wrongCount: 2,
      lastSeenAt: '2026-05-13T10:04:00.000Z',
      recentResults: [true, false, true, true],
    })

    expect(mastery).toBe(1)
  })

  it('returns wrong or low-mastery words for review', () => {
    let progress = createEmptyProgress()
    progress = updateProgressForAnswer(progress, 'doctor-arzt', true)
    progress = updateProgressForAnswer(progress, 'doctor-fieber', false)

    expect(getReviewWords(progress, words).map((word) => word.id)).toEqual([
      'doctor-fieber',
      'doctor-arzt',
    ])
  })
})
