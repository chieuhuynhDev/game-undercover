import type { WordPair } from '@/types/game'

// Runtime-only history: closing or reloading the app starts a fresh pool.
const usedWordPairIds = new Set<string>()

export function selectWordPair(pairs: readonly WordPair[]): WordPair {
  if (pairs.length === 0) {
    throw new Error('Không có cặp từ hợp lệ để bắt đầu game.')
  }

  let availablePairs = pairs.filter((pair) => !usedWordPairIds.has(pair.id))

  if (availablePairs.length === 0) {
    usedWordPairIds.clear()
    availablePairs = [...pairs]
  }

  const selectedPair = availablePairs[Math.floor(Math.random() * availablePairs.length)]
  usedWordPairIds.add(selectedPair.id)
  return selectedPair
}
