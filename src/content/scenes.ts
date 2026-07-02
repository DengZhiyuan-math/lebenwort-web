import type { SceneDefinition } from '../domain/types'

export const scenes: SceneDefinition[] = [
  {
    id: 'doctor',
    titleZh: '看病',
    subtitleDe: 'Beim Arzt',
    descriptionZh: '先认识看病场景里最常见的德国生存词。',
  },
  {
    id: 'supermarket',
    titleZh: '超市',
    subtitleDe: 'Im Supermarkt',
    descriptionZh: '围绕买菜、结账和日常采购建立词汇识别感。',
  },
]

export const sceneMap = Object.fromEntries(scenes.map((scene) => [scene.id, scene]))
