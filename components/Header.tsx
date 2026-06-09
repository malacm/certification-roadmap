'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useTab } from '@/lib/tab'

const COPY = {
  mateo: {
    eyebrow: "TruBlue of Kenosha · Mateo's Track",
    title: ['Job Site Manager', 'Training Roadmap'],
    sub: 'A 6-month path from shadowing dad on the job site to running them yourself — every cert, course, and Wisconsin licensing detail in one place.',
    pills: [
      'Wisconsin-specific',
      'Gateway Technical College, Kenosha',
      '529-eligible trade skills',
      'Interactive progress tracking',
    ],
  },
  dad: {
    eyebrow: "TruBlue of Kenosha · Owner Playbook",
    title: ['Step Back,', 'Build Up'],
    sub: "A 6-month plan for putting Mateo in the lead on the job site so you can spend the time you've been losing to field hours on what actually grows TruBlue Kenosha — sales, networking, and bigger contracts. Not retiring. Scaling.",
    pills: [
      'Mateo runs the field',
      'You run the growth',
      'Sales + marketing focus',
      'Interactive progress tracking',
    ],
  },
} as const

export function Header() {
  const { tab } = useTab()
  const copy = COPY[tab]

  return (
    <header className="relative bg-brand-navy text-white pt-20 pb-20 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 60%, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px, 90px 90px',
        }}
      />
      <div className="relative max-w-[1100px] mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
              {copy.eyebrow}
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              {copy.title[0]}
              <br />
              {copy.title[1]}
            </h1>

            <p className="mt-5 max-w-2xl text-base md:text-lg text-white/60 leading-relaxed">
              {copy.sub}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {copy.pills.map((pill) => (
                <span
                  key={pill}
                  className="bg-white/[0.08] border border-white/[0.12] text-white/65 text-xs rounded-full px-3 py-1"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </header>
  )
}
