'use client'

import { useEffect, useState } from 'react'
import { useActiveScopeCounts } from '@/lib/progress'
import { useTab } from '@/lib/tab'

const MATEO_SECTIONS = [
  { id: 'timeline', label: 'Phase Overview' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'cost-table', label: 'Cost Breakdown' },
  { id: 'gateway', label: 'Gateway Courses' },
  { id: 'checklist', label: 'Week-by-Week Plan' },
  { id: 'resources', label: 'Resources' },
]

const DAD_SECTIONS = [
  { id: 'dad-intro', label: 'The Reframe' },
  { id: 'dad-handoff', label: 'Handoff Phases' },
  { id: 'dad-advice', label: 'Advice Column' },
]

export function SidebarNav() {
  const { tab } = useTab()
  const sections = tab === 'dad' ? DAD_SECTIONS : MATEO_SECTIONS
  const [active, setActive] = useState(sections[0].id)
  const { done, total, hydrated } = useActiveScopeCounts(tab)
  const pct = hydrated && total > 0 ? Math.round((done / total) * 100) : 0

  useEffect(() => {
    setActive(sections[0].id)
  }, [tab, sections])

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
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections, tab])

  return (
    <aside className="hidden lg:block sticky top-12 w-[200px] shrink-0 self-start">
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3">
        Sections
      </p>
      <nav>
        <ul className="space-y-1">
          {sections.map((s) => {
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
          {tab === 'dad' ? "Dad's progress" : "Mateo's progress"}
        </p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="font-mono text-2xl font-bold text-stone-900">{pct}%</span>
          <span className="font-mono text-xs text-stone-400">
            · {done}/{total}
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
  const { tab } = useTab()
  const { done, total, hydrated } = useActiveScopeCounts(tab)
  const pct = hydrated && total > 0 ? Math.round((done / total) * 100) : 0
  const target = tab === 'dad' ? '#dad-handoff' : '#checklist'

  return (
    <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <a
        href={target}
        className="flex items-center gap-3 bg-brand-navy text-white rounded-full pl-4 pr-2 py-2 border border-white/10 shadow-lg shadow-stone-900/20"
      >
        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
          {tab === 'dad' ? 'Dad' : 'Mateo'}
        </span>
        <span className="font-mono text-sm font-bold">
          {done}/{total}
        </span>
        <span className="relative h-6 w-6 rounded-full bg-white/10 flex items-center justify-center font-mono text-[10px] font-bold">
          {pct}%
        </span>
      </a>
    </div>
  )
}
