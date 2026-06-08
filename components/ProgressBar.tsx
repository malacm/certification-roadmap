'use client'

import { useProgress } from '@/lib/progress'

export function ProgressBar() {
  const { completedCount, totalCount, hydrated } = useProgress()
  const pct = hydrated && totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-[3px] bg-stone-200/60">
      <div
        className="h-full bg-amber-400 transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Training roadmap progress"
      />
    </div>
  )
}
