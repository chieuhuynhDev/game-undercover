import { CardSelectionScreen } from '@/screens/CardSelectionScreen'
import { DiscussionScreen } from '@/screens/DiscussionScreen'
import { EliminationResultScreen } from '@/screens/EliminationResultScreen'
import { GameOverScreen } from '@/screens/GameOverScreen'
import { MrWhiteGuessScreen } from '@/screens/MrWhiteGuessScreen'
import { SetupScreen } from '@/screens/SetupScreen'
import { VotingScreen } from '@/screens/VotingScreen'
import { useGameStore } from '@/store/game-store'

export function GamePhaseRouter() {
  const phase = useGameStore((state) => state.phase)
  const players = useGameStore((state) => state.players)
  const cards = useGameStore((state) => state.cards)
  const discussionOrder = useGameStore((state) => state.discussionOrder)
  const currentSelectingPlayerIndex = useGameStore((state) => state.currentSelectingPlayerIndex)
  const lastEliminatedPlayerId = useGameStore((state) => state.lastEliminatedPlayerId)
  const winner = useGameStore((state) => state.winner)
  const winReason = useGameStore((state) => state.winReason)
  const claimCard = useGameStore((state) => state.claimCard)
  const goToVoting = useGameStore((state) => state.goToVoting)
  const confirmElimination = useGameStore((state) => state.confirmElimination)
  const continueAfterElimination = useGameStore((state) => state.continueAfterElimination)
  const submitMrWhiteGuess = useGameStore((state) => state.submitMrWhiteGuess)
  const resetGame = useGameStore((state) => state.resetGame)

  if (phase === 'card_selection') {
    const currentPlayer = players[currentSelectingPlayerIndex]
    if (currentPlayer) return <CardSelectionScreen cards={cards} currentPlayer={currentPlayer} onClaimCard={claimCard} />
  }

  if (phase === 'discussion') {
    const playerMap = new Map(players.map((player) => [player.id, player.name]))
    return <DiscussionScreen onGoToVoting={goToVoting} playerNames={discussionOrder.map((id) => playerMap.get(id) ?? id)} />
  }

  if (phase === 'voting') return <VotingScreen onConfirmElimination={confirmElimination} players={players} />

  if (phase === 'mr_white_guess' && lastEliminatedPlayerId) {
    const mrWhite = players.find((player) => player.id === lastEliminatedPlayerId)
    if (mrWhite) return <MrWhiteGuessScreen onSubmit={submitMrWhiteGuess} playerName={mrWhite.name} />
  }

  if (phase === 'game_over' && winner && winReason) {
    const eliminatedPlayer = lastEliminatedPlayerId
      ? players.find((player) => player.id === lastEliminatedPlayerId)
      : null
    return (
      <GameOverScreen
        eliminatedPlayerName={eliminatedPlayer?.name ?? null}
        eliminatedPlayerRole={eliminatedPlayer?.role ?? null}
        onReset={resetGame}
        reason={winReason}
        winner={winner}
      />
    )
  }

  if (phase === 'elimination_result' && lastEliminatedPlayerId) {
    const eliminatedPlayer = players.find((player) => player.id === lastEliminatedPlayerId)
    if (eliminatedPlayer) return <EliminationResultScreen onContinue={continueAfterElimination} playerName={eliminatedPlayer.name} role={eliminatedPlayer.role} />
  }

  return <SetupScreen />
}
