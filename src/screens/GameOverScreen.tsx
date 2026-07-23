import { RotateCcw, Trophy } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { PlayerRole, WinningFaction } from '@/types/game'

type GameOverScreenProps = {
  winner: WinningFaction
  reason: string
  eliminatedPlayerName: string | null
  eliminatedPlayerRole: PlayerRole | null
  onReset: () => void
}

const factionLabels: Record<WinningFaction, string> = {
  civilian: 'Dân thắng',
  undercover: 'Gián điệp thắng',
  mr_white: 'Mũ Trắng thắng',
}

const roleLabels: Record<PlayerRole, string> = {
  civilian: 'Dân',
  undercover: 'Gián điệp',
  mr_white: 'Mũ Trắng',
}

export function GameOverScreen({ eliminatedPlayerName, eliminatedPlayerRole, onReset, reason, winner }: GameOverScreenProps) {
  return (
    <main className="grid min-h-svh place-items-center p-6 text-white">
      <Card className="w-full max-w-md border-emerald-200/30 bg-black/25 text-white backdrop-blur-md">
        <CardHeader className="items-center text-center">
          <div className="grid size-20 place-items-center rounded-full bg-emerald-300/20 text-emerald-200"><Trophy className="size-10" /></div>
          <CardTitle className="mt-3 text-3xl font-black text-white">{factionLabels[winner]}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          {eliminatedPlayerName && eliminatedPlayerRole && (
            <div className="mb-5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-left">
              <p className="m-0 text-sm text-white/65">Người vừa bị loại</p>
              <p className="m-0 mt-1 text-lg font-extrabold text-white">{eliminatedPlayerName}</p>
              <p className="m-0 mt-1 text-sm text-orange-200">Vai trò: {roleLabels[eliminatedPlayerRole]}</p>
            </div>
          )}
          <p className="m-0 text-white/75">{reason}</p>
          <Button className="mt-7 w-full bg-emerald-500 font-extrabold text-white hover:bg-emerald-400" onClick={onReset} size="lg" type="button">
            Chơi ván mới
            <RotateCcw />
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
