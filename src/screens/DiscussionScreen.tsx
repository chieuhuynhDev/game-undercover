import { ListOrdered } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type DiscussionScreenProps = {
  onGoToVoting: () => void
  playerNames: string[]
}

export function DiscussionScreen({ onGoToVoting, playerNames }: DiscussionScreenProps) {
  return (
    <main className="relative isolate h-svh min-h-svh overflow-hidden text-white">
      <div className="mx-auto flex h-full w-[calc(100%-32px)] max-w-[720px] flex-col overflow-hidden py-8 max-[700px]:w-[calc(100%-24px)] max-[700px]:py-5">
        <header className="text-center">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.12em] text-emerald-300">Phát thẻ hoàn tất</p>
          <h1 className="m-0 mt-2 text-4xl font-black text-white max-[700px]:text-3xl">Mô tả Thời gian</h1>
          <p className="m-0 mt-3 text-white/75">Mỗi người mô tả từ bí mật theo đúng thứ tự.</p>
        </header>

        <Card className="mt-8 flex min-h-0 flex-1 flex-col border-white/20 bg-white/10 text-white backdrop-blur-md">
          <CardHeader className="shrink-0">
            <CardTitle className="flex items-center gap-2 text-white">
              <ListOrdered className="size-5 text-emerald-300" />
              Thứ tự mô tả
            </CardTitle>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 space-y-3 overflow-y-auto [scrollbar-color:rgb(255_255_255_/_55%)_transparent] [scrollbar-width:thin]">
            {playerNames.map((playerName, index) => (
              <div
                className="flex shrink-0 items-center gap-4 rounded-xl border border-white/15 bg-black/15 px-4 py-3"
                key={`${playerName}-${index}`}
              >
                <span className="grid size-8 place-items-center rounded-full bg-emerald-400 font-black text-slate-950">
                  {index + 1}
                </span>
                <span className="font-bold text-white">{playerName}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button
          className="mx-auto mt-8 w-full max-w-sm bg-orange-400 text-base font-extrabold text-white shadow-lg hover:bg-orange-500"
          onClick={onGoToVoting}
          size="lg"
        >
          Đi đến Bình chọn
        </Button>
      </div>
    </main>
  )
}
