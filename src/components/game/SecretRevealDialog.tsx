import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { GameCard } from '@/types/game'

type SecretRevealDialogProps = {
  card: GameCard | null
  playerName: string
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
}

export function SecretRevealDialog({
  card,
  playerName,
  onConfirm,
  onOpenChange,
}: SecretRevealDialogProps) {
  const isMrWhite = card?.role === 'mr_white'

  return (
    <Dialog open={card !== null} onOpenChange={onOpenChange}>
      <DialogContent
        className="gap-0 overflow-hidden rounded-[28px] border-2 border-white/85 bg-white p-0 text-slate-900 shadow-[0_24px_80px_rgb(15_23_42_/_32%)] ring-1 ring-slate-950/20 backdrop-blur-xl sm:max-w-md"
        showCloseButton={false}
      >
        <div className={`border-b-2 p-6 ${isMrWhite ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50'}`}>
          <DialogHeader className="items-center text-center">
            <div
              className={`grid size-20 place-items-center rounded-full border-4 border-white text-4xl font-extrabold text-white shadow-[0_10px_24px_rgb(15_23_42_/_18%)] ${isMrWhite ? 'bg-amber-400 ring-2 ring-amber-300/70' : 'bg-emerald-400 ring-2 ring-emerald-300/70'}`}
            >
              {isMrWhite ? '?' : card?.role === 'undercover' ? 'U' : 'C'}
            </div>
            <DialogTitle className="mt-3 text-2xl font-extrabold text-slate-900">
              {playerName}
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              {isMrWhite ? 'Bạn là Mũ Trắng' : 'Từ bí mật của bạn là'}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 rounded-2xl border-2 border-slate-200 bg-white px-5 py-8 text-center shadow-[inset_0_2px_8px_rgb(15_23_42_/_6%),_0_8px_20px_rgb(15_23_42_/_7%)]">
            <p className="m-0 text-2xl font-black uppercase tracking-wide text-slate-900">
              {isMrWhite ? 'Bạn không có từ bí mật' : card?.secretWord}
            </p>
          </div>
        </div>

        <DialogFooter className="mx-0 mb-0 rounded-b-[26px] border-t border-slate-200 bg-slate-50 p-5">
          <Button className="h-11 w-full rounded-xl border border-emerald-600 bg-emerald-500 font-bold text-white shadow-[0_6px_14px_rgb(5_150_105_/_22%)] hover:bg-emerald-600" onClick={onConfirm}>
            Đã xem, khóa thẻ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
