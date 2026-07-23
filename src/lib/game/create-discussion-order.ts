import type { Player } from '@/types/game'

export function createDiscussionOrder(
  players: readonly Player[],
  round: number,
): Player[] {
  if (players.length === 0) return []

  const eligiblePlayers = round === 1
    ? players.filter((player) => player.role !== 'mr_white')
    : [...players]
  const candidates = eligiblePlayers.length > 0 ? eligiblePlayers : [...players]
  const startingPlayer = candidates[Math.floor(Math.random() * candidates.length)]
  const startingIndex = players.findIndex((player) => player.id === startingPlayer.id)

  return [
    ...players.slice(startingIndex),
    ...players.slice(0, startingIndex),
  ]
}
