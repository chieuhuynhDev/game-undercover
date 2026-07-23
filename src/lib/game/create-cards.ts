import { shuffle } from '@/lib/game/shuffle'
import type { GameCard, Player, PlayerRole, WordPair } from '@/types/game'

type RoleCounts = {
  civilianCount: number
  undercoverCount: number
  mrWhiteCount: number
}

export function createCards(
  players: readonly Player[],
  counts: RoleCounts,
  wordPair: WordPair,
): GameCard[] {
  const roles: PlayerRole[] = [
    ...Array.from({ length: counts.civilianCount }, () => 'civilian' as const),
    ...Array.from({ length: counts.undercoverCount }, () => 'undercover' as const),
    ...Array.from({ length: counts.mrWhiteCount }, () => 'mr_white' as const),
  ]

  if (roles.length !== players.length) {
    throw new Error('Tổng số vai trò phải bằng tổng số người chơi.')
  }

  return shuffle(roles).map((role, index) => ({
    id: `card-${index + 1}`,
    role,
    secretWord: role === 'civilian'
      ? wordPair.civilianWord
      : role === 'undercover'
        ? wordPair.undercoverWord
        : null,
    state: 'face_down',
    claimedByPlayerId: null,
  }))
}
