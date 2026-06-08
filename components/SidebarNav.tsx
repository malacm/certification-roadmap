'use client'

import { useEffect, useState } from 'react'
import { useProgress } from '@/lib/progress'

const SECTIONS = [
  { id: 'timeline', label: 'Phase Overview' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'cost-table', label: 'Cost Breakdown' },
  { id: 'gateway', label: 'Gateway Courses' },
  { id: 'checklist', label: 'Week-by-Week Plan' },
  { id: 'resources', label: 'Resources' },
]

export function SidebarNav() {
  const [active, setActive] = useState(SECTIONS[0].id)
  const { completedCount, totalCount, hydrated } = useProgress()
  const pct = hydrated && totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <aside className="hidden lg:block sticky top-12 w-[200px] shrink-0 self-start">
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3">
        Sections
      </p>
      <nav>
        <ul className="space-y-1">
          {SECTIONS.map((s) => {
            const isActive = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`block text-xs font-bold py-1.5 pl-3 border-l-2 transition-colors ${
                    isActive
                      ? 'border-amber-400 text-amber-600'
                      : 'border-stone-200 text-stone-500 hover:text-stone-900 hover:border-stone-400'
                  }`}
                >
                  {s.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-8 rounded-xl border border-stone-200 bg-white p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
          Your Progress
        </p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="font-mono text-2xl font-bold text-stone-900">{pct}%</span>
          <span className="font-mono text-xs text-stone-400">
            · {completedCount}/{totalCount}
          </span>
        </div>
        <div className="mt-3 h-1.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-400 transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </aside>
  )
}

export function MobileProgressPill() {
  const { completedCount, totalCount, hydrated } = useProgress()
  const pct = hydrated && totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <a
        href="#checklist"
        className="flex items-center gap-3 bg-brand-navy text-white rounded-full pl-4 pr-2 py-2 border border-white/10 shadow-lg shadow-stone-900/20"
      >
        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
          Progress
        </span>
        <span className="font-mono text-sm font-bold">
          {completedCount}/{totalCount}
        </span>
        <span className="relative h-6 w-6 rounded-full bg-white/10 flex items-center justify-center font-mono text-[10px] font-bold">
          {pct}%
        </span>
      </a>
    </div>
  )
}
