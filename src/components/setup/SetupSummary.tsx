type SetupSummaryProps = {
  totalRoles: number
  playerCount: number
  isValid: boolean
  message: string
}

export function SetupSummary({ totalRoles, playerCount, isValid, message }: SetupSummaryProps) {
  return (
    <div className={`mt-3 grid gap-0.5 rounded-xl border border-white/30 bg-black/15 p-3.5 text-sm ${isValid ? 'text-[#d9ffe7]' : 'text-[#ffe5c7]'}`} role="status">
      <strong>{totalRoles} vai trò</strong>
      <span>{playerCount} người chơi</span>
      <small className="mt-1.5 leading-[1.35]">{message}</small>
    </div>
  )
}
