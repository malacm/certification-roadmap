import { ExternalLink } from 'lucide-react'
import { RESOURCES } from '@/lib/data'
import { SectionHeader } from './SectionHeader'

export function ResourceGrid() {
  return (
    <div>
      <SectionHeader
        eyebrow="Quick Links"
        title="Resources"
        description="Every provider, portal, and supplementary resource referenced in this roadmap."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {RESOURCES.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-stone-200 bg-white p-4 transition-all hover:shadow-sm hover:-translate-y-px hover:border-stone-300"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
              {r.category}
            </p>
            <p className="font-bold text-stone-900 text-sm mt-1 leading-snug">
              {r.name}
            </p>
            <p className="text-xs text-stone-500 mt-1 mb-3 leading-relaxed">
              {r.desc}
            </p>
            <span className="inline-flex items-center gap-1 text-blue-600 text-xs font-bold group-hover:underline">
              Open link
              <ExternalLink className="h-3 w-3" aria-hidden />
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}
