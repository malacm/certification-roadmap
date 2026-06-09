import { MILESTONES, PHASES, TIER_COLORS, type Milestone } from '@/lib/data'
import { SectionHeader } from './SectionHeader'

export function PhaseTimeline() {
  return (
    <div>
      <SectionHeader
        eyebrow="The Path"
        title="Three Milestones to Solo"
        description="Don't think about this as a 6-month sprint. Think in milestones — first you're job-ready, then advanced, then you keep stacking specialty credentials as you grow."
      />

      <div className="hidden md:grid grid-cols-[2fr_2fr_1fr] gap-3">
        {MILESTONES.map((m, i) => (
          <MilestoneCard key={m.id} milestone={m} number={i + 1} />
        ))}
      </div>

      <ol className="md:hidden space-y-4">
        {MILESTONES.map((m, i) => (
          <li key={m.id}>
            <MilestoneCard milestone={m} number={i + 1} />
          </li>
        ))}
      </ol>
    </div>
  )
}

function MilestoneCard({ milestone, number }: { milestone: Milestone; number: number }) {
  const colors = TIER_COLORS[milestone.tier]
  const phases = PHASES.filter((p) => milestone.phaseIds.includes(p.id))

  return (
    <div className={`relative rounded-2xl ${colors.bg} border ${colors.ring} ring-1 ${colors.ring} p-4 flex flex-col`}>
      <p className={`text-[10px] font-bold uppercase tracking-widest ${colors.text} mb-1`}>
        Milestone {number}
        <span className="opacity-60"> · {milestone.sub}</span>
      </p>
      <p className={`text-lg font-bold ${colors.text} tracking-tight leading-none`}>
        {milestone.label}
      </p>
      <p className="text-xs text-stone-600 mt-1.5 leading-snug">{milestone.blurb}</p>

      <div className="mt-4 pt-4 border-t border-white/60 grid grid-flow-col auto-cols-fr gap-2">
        {phases.map((p) => {
          const pColors = TIER_COLORS[p.tier]
          return (
            <div key={p.id} className="flex flex-col items-center text-center">
              <div
                className={`h-9 w-9 rounded-full ${pColors.solid} text-white font-bold flex items-center justify-center ring-2 ring-white`}
              >
                {p.number}
              </div>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                {p.timeframe}
              </p>
              <p className="mt-0.5 text-xs font-bold text-stone-900 leading-tight px-1">
                {p.title}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
