import { describe, expect, it } from 'vitest'

import { normalizeVietnamese } from '@/lib/game/normalize-vietnamese'

describe('normalizeVietnamese', () => {
  it('removes accents, normalizes whitespace, and lowercases', () => {
    expect(normalizeVietnamese('  Đàn   Guitar  ')).toBe('dan guitar')
  })

  it('keeps already normalized words stable', () => {
    expect(normalizeVietnamese('ca phe')).toBe('ca phe')
  })
})
