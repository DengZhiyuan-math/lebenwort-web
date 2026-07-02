import doctorWords from '../content/wordpacks/doctor.json'
import supermarketWords from '../content/wordpacks/supermarket.json'
import type { SceneId, VocabularyItem } from './types'

const wordpacks: Record<SceneId, VocabularyItem[]> = {
  doctor: doctorWords as VocabularyItem[],
  supermarket: supermarketWords as VocabularyItem[],
}

function cloneWord(word: VocabularyItem): VocabularyItem {
  return {
    ...word,
    parts: [...word.parts],
    tags: [...word.tags],
  }
}

export function getWordsForScene(sceneId: SceneId): VocabularyItem[] {
  return wordpacks[sceneId].map(cloneWord)
}

export function getAllWords(): VocabularyItem[] {
  return (Object.values(wordpacks) as VocabularyItem[][]).flatMap((words) => words.map(cloneWord))
}
