import { Crown, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type MrWhiteGuessScreenProps = {
  playerName: string
  onSubmit: (guess: string) => void
}

export function MrWhiteGuessScreen({ onSubmit, playerName }: MrWhiteGuessScreenProps) {
  const [guess, setGuess] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (guess.trim()) onSubmit(guess)
  }

  return (
    <main className="grid min-h-svh place-items-center p-6 text-white">
      <Card className="w-full max-w-md border-amber-200/30 bg-black/25 text-white backdrop-blur-md">
        <CardHeader className="items-center text-center">
          <div className="grid size-16 place-items-center rounded-full bg-amber-300/20 text-amber-200"><Crown className="size-8" /></div>
          <CardTitle className="mt-3 text-3xl font-black text-white">{playerName} là Mũ Trắng</CardTitle>
          <p className="m-0 text-white/75">Hãy đoán từ bí mật của Dân để giành chiến thắng.</p>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label className="text-white" htmlFor="mr-white-guess">Từ bạn đoán</Label>
              <Input autoComplete="off" className="h-11 border-white/40 bg-white/10 text-white placeholder:text-white/50" id="mr-white-guess" onChange={(event) => setGuess(event.target.value)} placeholder="Nhập từ của Dân" value={guess} />
            </div>
            <Button className="bg-amber-400 font-extrabold text-slate-950 hover:bg-amber-300" disabled={!guess.trim()} size="lg" type="submit">
              Xác nhận đáp án
              <Send />
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
