import type { Player, WinningFaction } from '@/types/game'

export type WinnerResult = {
  winner: WinningFaction | null
  reason: string | null
}

export function checkWinner(players: readonly Player[]): WinnerResult {
  const alivePlayers = players.filter((player) => !player.isEliminated)
  const civiliansAlive = alivePlayers.filter((player) => player.role === 'civilian').length
  const undercoversAlive = alivePlayers.filter((player) => player.role === 'undercover').length
  const mrWhitesAlive = alivePlayers.filter((player) => player.role === 'mr_white').length

  if (undercoversAlive > 0 && civiliansAlive <= 1) {
    return {
      winner: 'undercover',
      reason: 'Số Dân còn lại không đủ để tiếp tục loại Gián điệp.',
    }
  }

  if (undercoversAlive === 0 && mrWhitesAlive === 0 && civiliansAlive > 0) {
    return {
      winner: 'civilian',
      reason: 'Toàn bộ Gián điệp và Mũ Trắng đã bị loại.',
    }
  }

  if (undercoversAlive === 0 && civiliansAlive === 0 && mrWhitesAlive > 0) {
    return {
      winner: 'mr_white',
      reason: 'Mũ Trắng là người sống sót cuối cùng.',
    }
  }

  return { winner: null, reason: null }
}
