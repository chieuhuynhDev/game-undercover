import { create } from 'zustand'

import wordPairs from '@/data/word-pairs.vi.json'
import { createCards } from '@/lib/game/create-cards'
import { createDiscussionOrder } from '@/lib/game/create-discussion-order'
import { checkWinner } from '@/lib/game/check-winner'
import { normalizeVietnamese } from '@/lib/game/normalize-vietnamese'
import { selectWordPair } from '@/lib/game/select-word-pair'
import { validateSetup } from '@/lib/game/validate-setup'
import type { GameCard, GamePhase, Player, SetupPlayer, WinningFaction, WordPair } from '@/types/game'

type RoleCounts = {
  civilian: number
  undercover: number
  mr_white: number
}

type GameStore = {
  phase: GamePhase
  setupPlayers: SetupPlayer[]
  roleCounts: RoleCounts
  players: Player[]
  cards: GameCard[]
  wordPair: WordPair | null
  currentSelectingPlayerIndex: number
  currentRound: number
  discussionOrder: string[]
  lastEliminatedPlayerId: string | null
  winner: WinningFaction | null
  winReason: string | null
  updateSetupPlayer: (id: string, name: string) => void
  addSetupPlayer: () => void
  removeSetupPlayer: (id: string) => void
  setRoleCount: (role: keyof RoleCounts, value: number) => void
  startGame: () => boolean
  claimCard: (cardId: string) => void
  goToVoting: () => void
  confirmElimination: (playerId: string) => void
  continueAfterElimination: () => void
  submitMrWhiteGuess: (guess: string) => void
  resetGame: () => void
}

const createSetupPlayer = (index: number): SetupPlayer => ({
  id: `setup-player-${index}`,
  name: '',
})

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'setup',
  setupPlayers: [createSetupPlayer(1), createSetupPlayer(2), createSetupPlayer(3)],
  roleCounts: { civilian: 1, undercover: 1, mr_white: 1 },
  players: [],
  cards: [],
  wordPair: null,
  currentSelectingPlayerIndex: 0,
  currentRound: 1,
  discussionOrder: [],
  lastEliminatedPlayerId: null,
  winner: null,
  winReason: null,

  updateSetupPlayer: (id, name) => set((state) => ({
    setupPlayers: state.setupPlayers.map((player) => player.id === id ? { ...player, name } : player),
  })),

  addSetupPlayer: () => set((state) => ({
    setupPlayers: [...state.setupPlayers, createSetupPlayer(state.setupPlayers.length + 1)],
  })),

  removeSetupPlayer: (id) => set((state) => state.setupPlayers.length <= 3
    ? state
    : { setupPlayers: state.setupPlayers.filter((player) => player.id !== id) }),

  setRoleCount: (role, value) => set((state) => {
    const otherRoleTotal = Object.entries(state.roleCounts)
      .filter(([otherRole]) => otherRole !== role)
      .reduce((total, [, count]) => total + count, 0)
    const maxAllowed = Math.max(0, state.setupPlayers.length - otherRoleTotal)
    return { roleCounts: { ...state.roleCounts, [role]: Math.min(maxAllowed, Math.max(0, value)) } }
  }),

  startGame: () => {
    const { setupPlayers, roleCounts } = get()
    const validation = validateSetup(
      setupPlayers,
      roleCounts.civilian,
      roleCounts.undercover,
      roleCounts.mr_white,
    )
    if (!validation.isValid) return false

    const players: Player[] = setupPlayers.map((player) => ({
      ...player,
      name: player.name.trim(),
      role: null,
      secretWord: null,
      selectedCardId: null,
      isEliminated: false,
    }))
    const selectedPair = selectWordPair(wordPairs)
    const cards = createCards(players, {
      civilianCount: roleCounts.civilian,
      undercoverCount: roleCounts.undercover,
      mrWhiteCount: roleCounts.mr_white,
    }, selectedPair)

    set({
      phase: 'card_selection',
      players,
      cards,
      wordPair: selectedPair,
      currentSelectingPlayerIndex: 0,
      currentRound: 1,
      discussionOrder: [],
      lastEliminatedPlayerId: null,
      winner: null,
      winReason: null,
    })
    return true
  },

  claimCard: (cardId) => {
    const { players, cards, currentSelectingPlayerIndex } = get()
    const currentPlayer = players[currentSelectingPlayerIndex]
    const selectedCard = cards.find((card) => card.id === cardId)
    if (!currentPlayer || !selectedCard || selectedCard.state !== 'face_down') return

    const updatedPlayers = players.map((player) => player.id === currentPlayer.id
      ? { ...player, role: selectedCard.role, secretWord: selectedCard.secretWord, selectedCardId: selectedCard.id }
      : player)
    const nextPlayerIndex = currentSelectingPlayerIndex + 1
    set({
      players: updatedPlayers,
      cards: cards.map((card) => card.id === selectedCard.id
        ? { ...card, state: 'claimed_locked', claimedByPlayerId: currentPlayer.id }
        : card),
      currentSelectingPlayerIndex: nextPlayerIndex,
      ...(nextPlayerIndex === players.length
        ? {
            phase: 'discussion' as const,
            discussionOrder: createDiscussionOrder(updatedPlayers, 1).map((player) => player.id),
          }
        : {}),
    })
  },

  goToVoting: () => set({ phase: 'voting' }),

  confirmElimination: (playerId) => {
    const { players } = get()
    const eliminatedPlayer = players.find((player) => player.id === playerId)
    if (!eliminatedPlayer || eliminatedPlayer.isEliminated) return

    const updatedPlayers = players.map((player) => player.id === playerId ? { ...player, isEliminated: true } : player)
    if (eliminatedPlayer.role === 'mr_white') {
      set({ players: updatedPlayers, lastEliminatedPlayerId: playerId, phase: 'mr_white_guess' })
      return
    }

    const result = checkWinner(updatedPlayers)

    set({
      players: updatedPlayers,
      lastEliminatedPlayerId: playerId,
      phase: result.winner ? 'game_over' : 'elimination_result',
      winner: result.winner,
      winReason: result.reason,
    })
  },

  continueAfterElimination: () => {
    const { players, currentRound } = get()
    const alivePlayers = players.filter((player) => !player.isEliminated)
    if (alivePlayers.length < 3) return
    set({
      phase: 'discussion',
      currentRound: currentRound + 1,
      discussionOrder: createDiscussionOrder(alivePlayers, currentRound + 1).map((player) => player.id),
    })
  },

  submitMrWhiteGuess: (guess) => {
    const { wordPair, players } = get()
    if (!wordPair) return

    const normalizedGuess = normalizeVietnamese(guess)
    const normalizedWord = normalizeVietnamese(wordPair.civilianWord)
    if (normalizedGuess === normalizedWord) {
      set({
        phase: 'game_over',
        winner: 'mr_white',
        winReason: 'Mũ Trắng đã đoán đúng từ của Dân.',
      })
      return
    }

    const result = checkWinner(players)
    set({
      phase: result.winner ? 'game_over' : 'elimination_result',
      winner: result.winner,
      winReason: result.winner
        ? `${result.reason} Mũ Trắng đã đoán sai.`
        : 'Mũ Trắng đã đoán sai. Trò chơi tiếp tục.',
    })
  },

  resetGame: () => set((state) => ({
    phase: 'setup',
    players: [],
    cards: [],
    wordPair: null,
    currentSelectingPlayerIndex: 0,
    currentRound: 1,
    discussionOrder: [],
    lastEliminatedPlayerId: null,
    winner: null,
    winReason: null,
    setupPlayers: state.setupPlayers.map((player) => ({ ...player })),
  })),
}))

export type { RoleCounts }
