import { describe, expect, it } from 'vitest'
import { validateWordpacks } from '../scripts/validate-wordpacks'

describe('wordpack validation', () => {
  it('accepts the local JSON wordpacks', async () => {
    await expect(validateWordpacks()).resolves.toBeUndefined()
  })
})
