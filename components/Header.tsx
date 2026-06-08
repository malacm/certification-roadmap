'use client'

import { motion } from 'framer-motion'

const PILLS = [
  'Wisconsin-specific',
  'Gateway Technical College, Kenosha',
  '529-eligible trade skills',
  'Interactive progress tracking',
]

export function Header() {
  return (
    <header className="relative bg-brand-navy text-white pt-20 pb-32 overflow-hidden">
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
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[11px] font-bold uppercase tracking-widest text-amber-400"
        >
          TruBlue of Kenosha · Family Business Playbook
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]"
        >
          Job Site Manager
          <br />
          Training Roadmap
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-5 max-w-2xl text-base md:text-lg text-white/60 leading-relaxed"
        >
          A 6-month path from shadowing dad on the truck to running the crew —
          every cert, course, and Wisconsin licensing detail in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {PILLS.map((pill) => (
            <span
              key={pill}
              className="bg-white/[0.08] border border-white/[0.12] text-white/65 text-xs rounded-full px-3 py-1"
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </header>
  )
}
