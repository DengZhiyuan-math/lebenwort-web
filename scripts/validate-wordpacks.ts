import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const currentFilePath = fileURLToPath(import.meta.url)
const repoRoot = resolve(dirname(currentFilePath), '..')
const wordpackDir = resolve(repoRoot, 'src/content/wordpacks')
const expectedScenes = ['doctor', 'supermarket'] as const

type SceneId = (typeof expectedScenes)[number]

interface WordItem {
  id: string
  sceneId: SceneId
  word: string
  meaningZh: string
  parts: Array<{ text: string; meaningZh: string }>
  memoryHintZh: string
  example: { de: string; zh: string }
  choices: string[]
  correctChoiceIndex: number
  priority: number
  tags: string[]
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message)
  }
}

function validateWordItem(word: WordItem, sceneId: SceneId, index: number) {
  const label = `${sceneId}[${index}]`
  assert(typeof word.id === 'string' && word.id.length > 0, `${label}: id is required`)
  assert(word.sceneId === sceneId, `${label}: sceneId must match file name`)
  assert(typeof word.word === 'string' && word.word.length > 0, `${label}: word is required`)
  assert(typeof word.meaningZh === 'string' && word.meaningZh.length > 0, `${label}: meaningZh is required`)
  assert(Array.isArray(word.parts) && word.parts.length > 0, `${label}: parts must be a non-empty array`)
  for (const part of word.parts) {
    assert(typeof part.text === 'string' && part.text.length > 0, `${label}: part.text is required`)
    assert(typeof part.meaningZh === 'string' && part.meaningZh.length > 0, `${label}: part.meaningZh is required`)
  }
  assert(typeof word.memoryHintZh === 'string' && word.memoryHintZh.length > 0, `${label}: memoryHintZh is required`)
  assert(typeof word.example?.de === 'string' && word.example.de.length > 0, `${label}: example.de is required`)
  assert(typeof word.example?.zh === 'string' && word.example.zh.length > 0, `${label}: example.zh is required`)
  assert(Array.isArray(word.choices) && word.choices.length === 4, `${label}: choices must have exactly 4 options`)
  assert(
    Number.isInteger(word.correctChoiceIndex) &&
      word.correctChoiceIndex >= 0 &&
      word.correctChoiceIndex < word.choices.length,
    `${label}: correctChoiceIndex must point to a valid choice`,
  )
  assert(word.choices[word.correctChoiceIndex] === word.meaningZh, `${label}: correct choice must equal meaningZh`)
  assert(Number.isInteger(word.priority) && word.priority >= 1, `${label}: priority must be a positive integer`)
  assert(Array.isArray(word.tags) && word.tags.length > 0, `${label}: tags must be a non-empty array`)
}

export async function validateWordpacks() {
  for (const sceneId of expectedScenes) {
    const filePath = resolve(wordpackDir, `${sceneId}.json`)
    const raw = await readFile(filePath, 'utf8')
    const parsed = JSON.parse(raw) as WordItem[]

    assert(Array.isArray(parsed), `${sceneId}: file must contain an array`)
    assert(parsed.length === 10, `${sceneId}: must contain exactly 10 words`)
    const uniqueIds = new Set(parsed.map((word) => word.id))
    assert(uniqueIds.size === parsed.length, `${sceneId}: ids must be unique`)
    parsed.forEach((word, index) => validateWordItem(word, sceneId, index))
  }
}

if (process.argv[1] && resolve(process.argv[1]) === currentFilePath) {
  validateWordpacks()
    .then(() => {
      console.log('Wordpack validation passed.')
    })
    .catch((error: unknown) => {
      const message = error instanceof Error ? error.message : 'Unknown validation error'
      console.error(message)
      process.exitCode = 1
    })
}
