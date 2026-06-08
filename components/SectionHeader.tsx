interface Props {
  eyebrow: string
  title: string
  description: string
}

export function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <div className="mb-8">
      <p className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-1">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
        {title}
      </h2>
      <p className="text-sm text-stone-500 mt-1 leading-relaxed">
        {description}
      </p>
    </div>
  )
}
