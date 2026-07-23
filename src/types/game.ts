export type PlayerRole = 'civilian' | 'undercover' | 'mr_white'

export type CardState = 'face_down' | 'revealed_temp' | 'claimed_locked'

export type GamePhase =
  | 'setup'
  | 'card_selection'
  | 'discussion'
  | 'voting'
  | 'elimination_result'
  | 'mr_white_guess'
  | 'game_over'

export type WinningFaction = 'civilian' | 'undercover' | 'mr_white'

export type WordPair = {
  id: string
  civilianWord: string
  undercoverWord: string
}

export type SetupPlayer = {
  id: string
  name: string
}

export type Player = {
  id: string
  name: string
  role: PlayerRole | null
  secretWord: string | null
  selectedCardId: string | null
  isEliminated: boolean
}

export type GameCard = {
  id: string
  role: PlayerRole
  secretWord: string | null
  state: CardState
  claimedByPlayerId: string | null
}
