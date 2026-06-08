'use client'

import { motion } from 'framer-motion'
import { COSTS } from '@/lib/data'

interface Card {
  label: string
  value: string
  sub: string
  accent: string
}

const CARDS: Card[] = [
  {
    label: 'Certs & Licensing',
    value: COSTS.certsOnly,
    sub: 'Core required + recommended certs only',
    accent: 'bg-amber-400',
  },
  {
    label: 'Full Track',
    value: COSTS.fullTrack,
    sub: 'Certs + Gateway courses + CAPS',
    accent: 'bg-brand-blue',
  },
  {
    label: '529-Eligible',
    value: COSTS.fivetwenty9,
    sub: 'Gateway tuition + CAPS qualify',
    accent: 'bg-emerald-500',
  },
  {
    label: 'Job-Ready In',
    value: COSTS.timeToReady,
    sub: 'Required certs + initial shadowing',
    accent: 'bg-stone-400',
  },
]

export function CostSummary() {
  return (
    <div className="relative max-w-[1100px] mx-auto px-6 -mt-20 z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 + i * 0.08 }}
            className="relative bg-white rounded-2xl border border-stone-200 p-5 overflow-hidden"
          >
            <div className={`absolute top-0 left-0 right-0 h-[3px] ${card.accent}`} />
            <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">
              {card.label}
            </p>
            <p className="font-mono text-3xl font-bold text-stone-900 mt-2 leading-none">
              {card.value}
            </p>
            <p className="text-xs text-stone-400 mt-2 leading-snug">{card.sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
