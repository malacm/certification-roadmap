'use client'

import { motion } from 'framer-motion'
import { Hammer, HandshakeIcon } from 'lucide-react'
import { useTab, type Tab } from '@/lib/tab'

const TABS: { id: Tab; label: string; sub: string; icon: typeof Hammer }[] = [
  { id: 'mateo', label: 'Mateo', sub: 'Training & certs', icon: Hammer },
  { id: 'dad', label: 'Dad', sub: 'Owner handoff', icon: HandshakeIcon },
]

export function TabSwitcher() {
  const { tab, setTab } = useTab()

  return (
    <div className="relative max-w-[1100px] mx-auto px-6 mt-10">
      <div className="inline-flex bg-white border border-stone-200 rounded-2xl p-1.5 shadow-sm">
        {TABS.map((t) => {
          const active = tab === t.id
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl text-left transition-colors ${
                active ? 'text-white' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tab-active-bg"
                  className="absolute inset-0 bg-brand-navy rounded-xl"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <Icon className="relative h-4 w-4 shrink-0" aria-hidden />
              <span className="relative flex flex-col leading-tight">
                <span className="text-sm font-bold">{t.label}</span>
                <span
                  className={`text-[10px] uppercase tracking-widest ${
                    active ? 'text-amber-300' : 'text-stone-400'
                  }`}
                >
                  {t.sub}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
