import { useState } from 'react'
import { LockKeyhole } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SecretRevealDialog } from '@/components/game/SecretRevealDialog'
import type { GameCard, Player } from '@/types/game'

type CardSelectionScreenProps = {
  cards: GameCard[]
  currentPlayer: Player
  onClaimCard: (cardId: string) => void
}

export function CardSelectionScreen({ cards, currentPlayer, onClaimCard }: CardSelectionScreenProps) {
  const [selectedCard, setSelectedCard] = useState<GameCard | null>(null)
  const remainingCards = cards.filter((card) => card.state === 'face_down').length

  return (
    <main className="relative isolate h-svh min-h-svh overflow-hidden text-white">
      <div className="mx-auto flex h-full w-[calc(100%-32px)] max-w-[1040px] flex-col overflow-y-auto py-7 max-[700px]:w-[calc(100%-24px)] max-[700px]:py-5">
        <header className="shrink-0 text-center">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.12em] text-cyan-300">Đến lượt</p>
          <h1 className="m-0 mt-2 text-4xl font-black tracking-tight text-white max-[700px]:text-3xl">
            {currentPlayer.name}
          </h1>
          <p className="m-0 mt-2 text-lg text-white/80">Hãy chọn lấy 1 thẻ bài</p>
        </header>

        <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
          <span className="text-sm text-white/75">Thẻ còn lại</span>
          <strong className="text-xl text-white">{remainingCards}</strong>
        </div>

        <section className="grid flex-1 grid-cols-2 content-start gap-5 py-8 sm:grid-cols-3 lg:grid-cols-4">
          {cards.map((card, index) => {
            const isLocked = card.state === 'claimed_locked'

            return (
              <Button
                className={`group relative h-44 w-full rounded-2xl border-2 p-0 shadow-xl transition-transform sm:h-52 ${isLocked ? 'cursor-not-allowed border-white/10 bg-slate-900/75 opacity-70' : 'border-amber-300/70 bg-gradient-to-br from-amber-300 to-orange-500 hover:-translate-y-1 hover:shadow-amber-300/30'}`}
                disabled={isLocked}
                key={card.id}
                onClick={() => setSelectedCard(card)}
                type="button"
                variant="ghost"
              >
                <span className="grid place-items-center gap-2 text-center">
                  {isLocked ? <LockKeyhole className="size-8 text-white/80" /> : <span className="text-5xl font-black text-white/90">?</span>}
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
                    {isLocked ? 'Đã chọn' : `Thẻ ${index + 1}`}
                  </span>
                </span>
              </Button>
            )
          })}
        </section>

        <Card className="shrink-0 border-white/20 bg-white/10 text-white backdrop-blur-md">
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="m-0 text-sm text-white/70">Người đang chọn</p>
              <p className="m-0 mt-1 font-bold text-white">{currentPlayer.name}</p>
            </div>
            <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-sm font-bold text-cyan-200">Chọn 1 thẻ</span>
          </CardContent>
        </Card>
      </div>

      <SecretRevealDialog
        card={selectedCard}
        onConfirm={() => {
          if (selectedCard) onClaimCard(selectedCard.id)
          setSelectedCard(null)
        }}
        onOpenChange={() => undefined}
        playerName={currentPlayer.name}
      />
    </main>
  )
}
