'use client'

import { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { TIER_COLORS } from '@/lib/data'
import { DAD_PHASES, dadTaskId } from '@/lib/data-dad'
import { useProgress } from '@/lib/progress'
import { SectionHeader } from './SectionHeader'

export function DadChecklist() {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  return (
    <div>
      <SectionHeader
        eyebrow="The Plan"
        title="Handoff Phases"
        description="Five phases over six months. Check items off as you do them — progress saves automatically in your browser."
      />

      <div className="space-y-4">
        {DAD_PHASES.map((phase) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            collapsed={Boolean(collapsed[phase.id])}
            onToggle={() =>
              setCollapsed((prev) => ({ ...prev, [phase.id]: !prev[phase.id] }))
            }
          />
        ))}
      </div>
    </div>
  )
}

interface PhaseCardProps {
  phase: (typeof DAD_PHASES)[number]
  collapsed: boolean
  onToggle: () => void
}

function PhaseCard({ phase, collapsed, onToggle }: PhaseCardProps) {
  const { isDone, toggle, dadPhaseCompletion } = useProgress()
  const colors = TIER_COLORS[phase.tier]
  const { done, total } = dadPhaseCompletion(phase.id)
  const complete = done === total && total > 0

  return (
    <div className="rounded-2xl bg-white border border-stone-200 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-stone-50 transition-colors"
        aria-expanded={!collapsed}
      >
        <div
          className={`relative h-9 w-9 shrink-0 rounded-full ${colors.solid} text-white font-bold flex items-center justify-center`}
        >
          {complete ? (
            <Check className="h-5 w-5" aria-hidden />
          ) : (
            <span>{phase.number}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
            {phase.timeframe}
          </p>
          <p className="text-base font-bold text-stone-900 leading-tight">
            {phase.title}
          </p>
        </div>

        <span
          className={`shrink-0 text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
            complete
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-stone-100 text-stone-600'
          }`}
        >
          {done}/{total}
        </span>

        <ChevronDown
          className={`h-4 w-4 text-stone-400 transition-transform ${
            collapsed ? '' : 'rotate-180'
          }`}
          aria-hidden
        />
      </button>

      {!collapsed && (
        <ul className="px-5 pb-5 pt-1 space-y-2 border-t border-stone-100">
          {phase.tasks.map((task, i) => {
            const id = dadTaskId(phase.id, i)
            const checked = isDone(id)
            return (
              <li key={i}>
                <label className="flex items-start gap-3 cursor-pointer group p-2 rounded-lg hover:bg-stone-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(id)}
                    className="mt-0.5 h-4 w-4 rounded border-stone-300 accent-amber-500 cursor-pointer shrink-0"
                  />
                  <span
                    className={`text-sm leading-relaxed transition-colors ${
                      checked ? 'line-through text-stone-400' : 'text-stone-700'
                    }`}
                  >
                    {task}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
