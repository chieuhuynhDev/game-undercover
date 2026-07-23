import type { SetupPlayer } from '@/types/game'

export type SetupValidation = {
  isValid: boolean
  message: string
}

export function validateSetup(
  players: readonly SetupPlayer[],
  civilianCount: number,
  undercoverCount: number,
  mrWhiteCount: number,
): SetupValidation {
  const names = players.map((player) => player.name.trim()).filter(Boolean)
  const hasDuplicateNames = new Set(names.map((name) => name.toLocaleLowerCase())).size !== names.length
  const totalRoles = civilianCount + undercoverCount + mrWhiteCount
  const hasRequiredRoles = civilianCount >= 1 && undercoverCount >= 1 && mrWhiteCount >= 1

  if (players.length < 3) return { isValid: false, message: 'Cần ít nhất 3 người chơi.' }
  if (players.some((player) => !player.name.trim())) return { isValid: false, message: 'Hãy nhập đủ tên người chơi.' }
  if (hasDuplicateNames) return { isValid: false, message: 'Tên người chơi không được trùng nhau.' }
  if (!hasRequiredRoles) return { isValid: false, message: 'Cần ít nhất 1 Dân, 1 Gián điệp và 1 Mũ Trắng.' }
  if (totalRoles !== players.length) return { isValid: false, message: 'Tổng số vai trò phải bằng số người chơi.' }

  return { isValid: true, message: 'Thiết lập hợp lệ. Có thể bắt đầu chơi.' }
}
