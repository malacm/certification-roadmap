import { PHASES, TIER_COLORS } from '@/lib/data'
import { SectionHeader } from './SectionHeader'

export function PhaseTimeline() {
  return (
    <div>
      <SectionHeader
        eyebrow="The Path"
        title="Five Phases, ~6 Months"
        description="Required certs gate the first two phases. Recommended and Gateway work runs alongside live job site shadowing. Advanced credentials come once you're running jobs solo."
      />

      <div className="hidden md:block">
        <div className="relative">
          <div className="absolute top-5 left-[5%] right-[5%] h-[2px] bg-stone-200" />
          <ol className="relative grid grid-cols-5 gap-2">
            {PHASES.map((phase) => {
              const colors = TIER_COLORS[phase.tier]
              return (
                <li key={phase.id} className="flex flex-col items-center text-center">
                  <div
                    className={`relative z-10 h-10 w-10 rounded-full ${colors.solid} text-white font-bold flex items-center justify-center ring-4 ring-stone-50`}
                  >
                    {phase.number}
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    {phase.timeframe}
                  </p>
                  <p className="mt-1 text-sm font-bold text-stone-900 leading-tight px-1">
                    {phase.title}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <ol className="md:hidden relative space-y-5 pl-2">
        <div className="absolute left-7 top-3 bottom-3 w-[2px] bg-stone-200" />
        {PHASES.map((phase) => {
          const colors = TIER_COLORS[phase.tier]
          return (
            <li key={phase.id} className="relative flex items-start gap-4">
              <div
                className={`relative z-10 h-10 w-10 shrink-0 rounded-full ${colors.solid} text-white font-bold flex items-center justify-center ring-4 ring-stone-50`}
              >
                {phase.number}
              </div>
              <div className="pt-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                  {phase.timeframe}
                </p>
                <p className="text-sm font-bold text-stone-900 leading-tight mt-0.5">
                  {phase.title}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
