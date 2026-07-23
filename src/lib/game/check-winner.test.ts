import { describe, expect, it } from 'vitest'

import { checkWinner } from '@/lib/game/check-winner'
import type { Player, PlayerRole } from '@/types/game'

function player(id: string, role: PlayerRole, isEliminated = false): Player {
  return {
    id,
    name: id,
    role,
    secretWord: null,
    selectedCardId: null,
    isEliminated,
  }
}

describe('checkWinner', () => {
  it('continues while both factions have enough players', () => {
    expect(checkWinner([player('a', 'civilian'), player('b', 'civilian'), player('u', 'undercover')]).winner).toBeNull()
  })

  it('declares undercover when only one civilian remains', () => {
    expect(checkWinner([player('c', 'civilian'), player('u', 'undercover')]).winner).toBe('undercover')
  })

  it('continues when civilians and undercover are still numerous', () => {
    expect(checkWinner([
      player('c1', 'civilian'),
      player('c2', 'civilian'),
      player('c3', 'civilian'),
      player('c4', 'civilian'),
      player('u1', 'undercover'),
      player('u2', 'undercover'),
      player('u3', 'undercover'),
      player('u4', 'undercover'),
    ]).winner).toBeNull()
  })

  it('does not end when undercover is gone but Mr White remains', () => {
    expect(checkWinner([player('c', 'civilian'), player('w', 'mr_white')]).winner).toBeNull()
  })

  it('declares civilians only after undercover and Mr White are gone', () => {
    expect(checkWinner([player('c', 'civilian'), player('u', 'undercover', true), player('w', 'mr_white', true)]).winner).toBe('civilian')
  })

  it('declares Mr White when they are the last survivor', () => {
    expect(checkWinner([player('c', 'civilian', true), player('w', 'mr_white')]).winner).toBe('mr_white')
  })
})
