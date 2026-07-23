import type { ReactNode } from 'react'

import bgApp from '@/assets/bg_app.png'

export function GameScreenLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate min-h-svh overflow-hidden text-white">
      <img alt="" aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 size-full object-cover object-center max-[700px]:object-[58%_center]" src={bgApp} />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[rgb(8_22_31_/_36%)]" />
      <div className="relative z-0 min-h-svh">{children}</div>
    </div>
  )
}
