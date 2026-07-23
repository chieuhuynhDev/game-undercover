import { ArrowRight, ShieldAlert } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { PlayerRole } from '@/types/game'

type EliminationResultScreenProps = {
  playerName: string
  role: PlayerRole | null
  onContinue: () => void
}

const roleLabels: Record<PlayerRole, string> = {
  civilian: 'Dân',
  undercover: 'Gián điệp',
  mr_white: 'Mũ Trắng',
}

export function EliminationResultScreen({ onContinue, playerName, role }: EliminationResultScreenProps) {
  return (
    <main className="relative isolate grid h-svh min-h-svh place-items-center overflow-hidden p-6 text-white">
      <Card className="w-full max-w-md border-white/20 bg-white/10 text-white backdrop-blur-md">
        <CardHeader className="items-center text-center">
          <div className="grid size-20 place-items-center rounded-full bg-orange-400/25 text-orange-300">
            <ShieldAlert className="size-10" />
          </div>
          <CardTitle className="mt-3 text-3xl font-black text-white">{playerName} bị loại</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="m-0 text-white/70">Vai trò được công bố là</p>
          <p className="m-0 mt-2 text-2xl font-extrabold text-orange-300">
            {role ? roleLabels[role] : 'Chưa xác định'}
          </p>
          {role === 'mr_white' && (
            <p className="m-0 mt-5 text-sm text-white/70">Bước đoán từ của Mũ Trắng sẽ được mở tiếp theo.</p>
          )}
          <Button className="mt-7 w-full bg-orange-500 font-bold text-white hover:bg-orange-600" onClick={onContinue} size="lg" type="button">
            Tiếp tục vòng chơi
            <ArrowRight />
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
