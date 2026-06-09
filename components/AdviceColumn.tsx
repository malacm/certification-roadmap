import { ADVICE, ADVICE_COLORS, type AdviceCard } from '@/lib/data-dad'
import { SectionHeader } from './SectionHeader'

export function AdviceColumn() {
  return (
    <div>
      <SectionHeader
        eyebrow="The Unwritten Rules"
        title="Advice for Dad"
        description="Principles for the parts of the handoff that don't fit on a checklist — pricing, trust, boundaries, and the harder stuff."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ADVICE.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </div>
  )
}

function Card({ card }: { card: AdviceCard }) {
  const colors = ADVICE_COLORS[card.category]
  return (
    <article className="relative rounded-2xl bg-white border border-stone-200 p-5 flex flex-col gap-3">
      <span
        className={`inline-flex self-start items-center gap-1.5 ${colors.bg} ${colors.text} text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
        {card.category}
      </span>
      <h3 className="text-base font-bold text-stone-900 leading-snug">
        {card.title}
      </h3>
      <p className="text-sm text-stone-500 leading-relaxed">{card.body}</p>
    </article>
  )
}
