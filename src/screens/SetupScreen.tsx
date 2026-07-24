import { CircleHelp, Plus, Trash2 } from 'lucide-react'
import { useMemo } from 'react'

import { RoleCountStepper } from '@/components/setup/RoleCountStepper'
import { SetupSummary } from '@/components/setup/SetupSummary'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { validateSetup } from '@/lib/game/validate-setup'
import { useGameStore } from '@/store/game-store'

export function SetupScreen() {
  const setupPlayers = useGameStore((state) => state.setupPlayers)
  const roleCounts = useGameStore((state) => state.roleCounts)
  const updateSetupPlayer = useGameStore((state) => state.updateSetupPlayer)
  const addSetupPlayer = useGameStore((state) => state.addSetupPlayer)
  const removeSetupPlayer = useGameStore((state) => state.removeSetupPlayer)
  const setRoleCount = useGameStore((state) => state.setRoleCount)
  const startGame = useGameStore((state) => state.startGame)
  const validation = useMemo(() => validateSetup(
    setupPlayers,
    roleCounts.civilian,
    roleCounts.undercover,
    roleCounts.mr_white,
  ), [roleCounts, setupPlayers])
  const totalRoles = roleCounts.civilian + roleCounts.undercover + roleCounts.mr_white
  const civilianMax = setupPlayers.length - roleCounts.undercover - roleCounts.mr_white
  const undercoverMax = setupPlayers.length - roleCounts.civilian - roleCounts.mr_white
  const mrWhiteMax = setupPlayers.length - roleCounts.civilian - roleCounts.undercover

  return (
    <main className="relative isolate h-svh min-h-svh overflow-hidden text-white max-[700px]:h-auto max-[700px]:overflow-y-auto">
      <div className="mx-auto flex h-full w-[calc(100%-32px)] max-w-[920px] flex-col overflow-hidden pb-12 pt-7 max-[700px]:h-auto max-[700px]:min-h-svh max-[700px]:w-[calc(100%-24px)] max-[700px]:overflow-visible max-[700px]:pb-6 max-[700px]:pt-[18px]">
        <header className="flex shrink-0 items-center gap-3">
          <div aria-hidden="true" className="grid size-11 place-items-center rounded-[14px] border border-white/42 bg-[#0ea5e9]/76 text-2xl font-extrabold shadow-[0_8px_18px_rgb(0_0_0_/_18%)]">U</div>
          <div>
            <p className="m-0 text-[13px] font-bold uppercase tracking-[0.08em] text-white/78">Trò chơi nhóm</p>
            <h1 className="m-0 text-xl font-extrabold tracking-[0.04em] text-white drop-shadow-[0_2px_8px_rgb(0_0_0_/_24%)]">UNDERCOVER</h1>
          </div>
          <Button aria-label="Hướng dẫn chơi" className="ml-auto text-white hover:bg-white/16" size="icon" type="button" variant="ghost"><CircleHelp /></Button>
        </header>

        <section className="shrink-0 py-[clamp(28px,7vh,64px)] pb-[clamp(16px,3vh,28px)]">
          <p className="m-0 text-[13px] font-bold uppercase tracking-[0.08em] text-white/78">Tạo ván chơi mới</p>
          <h2 className="m-0 mt-2 text-[clamp(30px,5vw,48px)] leading-[1.05] tracking-normal text-white drop-shadow-[0_2px_8px_rgb(0_0_0_/_24%)]">Ai đang giữ bí mật?</h2>
          <p className="m-0 mt-3 text-white/78">Nhập người chơi và phân vai để bắt đầu.</p>
        </section>

        <div className="grid min-h-0 grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] items-stretch gap-5 max-[700px]:grid-cols-1">
          <Card className="flex min-h-0 flex-col border-white/42 bg-[rgb(24_45_55_/_35%)] text-white shadow-[0_14px_34px_rgb(0_0_0_/_18%)] backdrop-blur-[10px] max-[700px]:h-[390px]">
            <CardHeader><CardTitle className="text-white">Người chơi</CardTitle><p className="m-0 text-sm text-white/78">Mỗi người chơi một dòng</p></CardHeader>
            <CardContent className="flex min-h-0 flex-1 flex-col gap-3">
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 [scrollbar-color:rgb(255_255_255_/_55%)_transparent] [scrollbar-width:thin]">
                {setupPlayers.map((player, index) => (
                  <div className="grid grid-cols-[28px_minmax(0,1fr)_32px] items-center gap-2" key={player.id}>
                    <Label className="text-center text-sm font-bold text-white/76" htmlFor={player.id}>{index + 1}</Label>
                    <Input aria-label={`Tên người chơi ${index + 1}`} autoComplete="off" className="border-white/50 bg-white/14 text-[16px] text-white placeholder:text-white/65 focus-visible:border-white/90 focus-visible:ring-white/20" id={player.id} onChange={(event) => updateSetupPlayer(player.id, event.target.value)} placeholder={`Tên người chơi ${index + 1}`} value={player.name} />
                    {setupPlayers.length > 3 && <Button aria-label={`Xóa người chơi ${index + 1}`} className="text-white/75 hover:bg-white/16" onClick={() => removeSetupPlayer(player.id)} size="icon" type="button" variant="ghost"><Trash2 /></Button>}
                  </div>
                ))}
              </div>
              <Button className="mt-1 w-full shrink-0 border-white/46 bg-white/10 text-white hover:bg-white/18" onClick={addSetupPlayer} type="button" variant="outline"><Plus />Thêm người chơi</Button>
            </CardContent>
          </Card>

          <Card className="flex min-h-0 flex-col border-white/42 bg-[rgb(24_45_55_/_35%)] text-white shadow-[0_14px_34px_rgb(0_0_0_/_18%)] backdrop-blur-[10px]">
            <CardHeader><CardTitle className="text-white">Vai trò</CardTitle><p className="m-0 text-sm text-white/78">Tùy chọn số lượng theo nhóm</p></CardHeader>
            <CardContent className="flex flex-col gap-3">
              <RoleCountStepper color="bg-[#4ade80]" label="Dân" max={civilianMax} onChange={(value) => setRoleCount('civilian', value)} value={roleCounts.civilian} />
              <RoleCountStepper color="bg-[#27313b]" label="Gián điệp" max={undercoverMax} onChange={(value) => setRoleCount('undercover', value)} value={roleCounts.undercover} />
              <RoleCountStepper color="bg-[#f5c542]" label="Mũ Trắng" max={mrWhiteMax} onChange={(value) => setRoleCount('mr_white', value)} value={roleCounts.mr_white} />
              <SetupSummary isValid={validation.isValid} message={validation.message} playerCount={setupPlayers.length} totalRoles={totalRoles} />
            </CardContent>
          </Card>
        </div>
        <Button className="mx-auto mt-[clamp(12px,3vh,32px)] flex w-full max-w-[420px] shrink-0 bg-[#22c55e] text-[17px] font-extrabold text-white shadow-[0_10px_22px_rgb(0_0_0_/_22%)] hover:bg-[#16a34a]" disabled={!validation.isValid} onClick={startGame} size="lg" type="button">Bắt đầu</Button>
      </div>
    </main>
  )
}
