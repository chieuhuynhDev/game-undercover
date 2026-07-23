import { Minus, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

type RoleCountStepperProps = {
  color: string
  label: string
  max?: number
  value: number
  onChange: (value: number) => void
}

export function RoleCountStepper({ color, label, max, value, onChange }: RoleCountStepperProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="flex items-center gap-2.5 font-bold">
        <span
          aria-hidden="true"
          className={`size-3 rounded-full shadow-[0_0_0_3px_rgb(255_255_255_/_16%)] ${color}`}
        />
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2.5" aria-label={`Số lượng ${label}`}>
        <Button
          aria-label={`Giảm số lượng ${label}`}
          className="border-white/55 bg-white/12 text-white hover:bg-white/22"
          disabled={value === 0}
          onClick={() => onChange(value - 1)}
          size="icon"
          type="button"
          variant="outline"
        >
          <Minus />
        </Button>
        <output className="min-w-6 text-center text-lg font-extrabold text-white">{value}</output>
        <Button
          aria-label={`Tăng số lượng ${label}`}
          className="border-white/55 bg-white/12 text-white hover:bg-white/22"
          disabled={max !== undefined && value >= max}
          onClick={() => onChange(value + 1)}
          size="icon"
          type="button"
          variant="outline"
        >
          <Plus />
        </Button>
      </div>
    </div>
  )
}
