import { Quote } from 'lucide-react'
import { DAD_PHASES, ADVICE, totalDadTaskCount } from '@/lib/data-dad'

export function DadIntro() {
  const phaseCount = DAD_PHASES.length
  const taskCount = totalDadTaskCount()
  const adviceCount = ADVICE.length

  return (
    <div className="rounded-2xl bg-white border border-stone-200 overflow-hidden">
      <div className="bg-brand-navy text-white px-6 py-5 flex items-center gap-3">
        <span className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center">
          <Quote className="h-5 w-5 text-amber-300" aria-hidden />
        </span>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
            Start Here
          </p>
          <h2 className="text-xl font-bold tracking-tight">The Reframe</h2>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-4">
        <p className="text-base text-stone-700 leading-relaxed">
          You built TruBlue Kenosha. You're not retiring, and you're not handing
          over the franchise — this is about making Mateo your second-in-command
          on the job site so you can spend the time you've been losing to field
          hours on what actually grows the business: sales calls, networking,
          bigger contracts, and the next service line you've been wanting to
          add.
        </p>
        <p className="text-base text-stone-700 leading-relaxed">
          Both halves matter. Mateo can't lead jobs if you don't visibly back
          him in front of clients. And you can't grow the book if you're stuck
          on every job. The plan below covers the practical handoff on the
          job site phase-by-phase, and the harder unwritten parts in the
          advice column.
        </p>
        <div className="pt-3 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <Stat label="Handoff Phases" value={String(phaseCount)} sub="Weeks 1 → Month 6+" />
          <Stat label="Field & Growth Tasks" value={String(taskCount)} sub="Across all five phases" />
          <Stat label="Advice Cards" value={String(adviceCount)} sub="The unwritten rules" />
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
        {label}
      </p>
      <p className="font-mono text-2xl font-bold text-stone-900 mt-1 leading-none">
        {value}
      </p>
      <p className="text-xs text-stone-400 mt-1">{sub}</p>
    </div>
  )
}
