'use client'

import { useActiveScopeCounts } from '@/lib/progress'
import { useTab } from '@/lib/tab'

export function ProgressBar() {
  const { tab } = useTab()
  const { done, total, hydrated } = useActiveScopeCounts(tab)
  const pct = hydrated && total > 0 ? (done / total) * 100 : 0

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-[3px] bg-stone-200/60">
      <div
        className="h-full bg-amber-400 transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${tab === 'dad' ? "Dad's handoff" : "Mateo's training"} progress`}
      />
    </div>
  )
}
