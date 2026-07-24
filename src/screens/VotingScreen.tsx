import { UserRound } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Player } from '@/types/game'

type VotingScreenProps = {
  players: Player[]
  onConfirmElimination: (playerId: string) => void
}

export function VotingScreen({ onConfirmElimination, players }: VotingScreenProps) {
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null)
  const alivePlayers = players.filter((player) => !player.isEliminated)
  const selectedPlayer = alivePlayers.find((player) => player.id === selectedPlayerId) ?? null

  return (
    <main className="relative isolate h-svh min-h-svh overflow-hidden text-white">
      <div className="mx-auto flex h-full w-[calc(100%-32px)] max-w-[760px] flex-col overflow-hidden py-8 max-[700px]:w-[calc(100%-24px)] max-[700px]:py-5">
        <header className="text-center">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.12em] text-orange-300">Giai đoạn bình chọn</p>
          <h1 className="m-0 mt-2 text-4xl font-black text-white max-[700px]:text-3xl">Ai bị loại?</h1>
          <p className="m-0 mt-3 text-white/75">Chọn một người chơi để công bố vai trò.</p>
        </header>

        <Card className="mt-8 flex min-h-0 flex-1 flex-col border-white/20 bg-white/10 text-white backdrop-blur-md">
          <CardHeader className="shrink-0 text-center">
            <CardTitle className="text-center text-white">Người chơi còn sống</CardTitle>
          </CardHeader>
          <CardContent className="grid min-h-0 flex-1 grid-cols-3 content-start gap-3 overflow-y-auto pb-28 [scrollbar-color:rgb(255_255_255_/_55%)_transparent] [scrollbar-width:thin]">
            {alivePlayers.map((player) => {
              const isSelected = player.id === selectedPlayerId

              return (
                <Button
                  className={`h-28 min-w-0 flex-col justify-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors active:translate-y-0 ${isSelected ? 'border-orange-300 bg-orange-400/25 text-white hover:bg-orange-400/25' : 'border-white/15 bg-black/15 text-white hover:bg-white/15'}`}
                  key={player.id}
                  onClick={() => setSelectedPlayerId(player.id)}
                  type="button"
                  variant="ghost"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
                    <UserRound className="size-5" />
                  </span>
                  <span className="w-full min-w-0 break-words text-center text-sm font-bold leading-tight">{player.name}</span>
                </Button>
              )
            })}
          </CardContent>
        </Card>

        {selectedPlayer && (
          <div className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-[760px] -translate-x-1/2 rounded-2xl border border-orange-200/45 bg-slate-950/90 p-4 text-center shadow-[0_16px_40px_rgb(0_0_0_/_35%)] backdrop-blur-xl">
            <p className="m-0 text-white/75">Loại người chơi này?</p>
            <p className="m-0 mt-1 text-xl font-extrabold text-white">{selectedPlayer.name}</p>
            <div className="mt-4 flex justify-center gap-3">
              <Button
                className="border-white bg-white font-semibold text-slate-900 shadow-sm hover:bg-slate-100 hover:text-slate-950"
                onClick={() => setSelectedPlayerId(null)}
                type="button"
                variant="outline"
              >
                Hủy bỏ
              </Button>
              <Button
                className="bg-orange-500 font-bold text-white hover:bg-orange-600"
                onClick={() => onConfirmElimination(selectedPlayer.id)}
                type="button"
              >
                Loại
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
