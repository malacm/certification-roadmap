import { ExternalLink, RefreshCw } from 'lucide-react'
import { CERTS, TIER_COLORS, TIER_LABEL, type Cert, type Tier } from '@/lib/data'
import { SectionHeader } from './SectionHeader'

const GROUPS: { tier: Tier; title: string; blurb: string }[] = [
  {
    tier: 'required',
    title: 'Required',
    blurb: 'Non-negotiable — Wisconsin law or TruBlue franchise rule.',
  },
  {
    tier: 'recommended',
    title: 'Recommended',
    blurb: 'Trust-builders and safety credentials clients expect on senior jobs.',
  },
  {
    tier: 'advanced',
    title: 'Advanced',
    blurb: 'Expands the bid sheet — bigger jobs, higher-margin work.',
  },
]

export function CertSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Credentials"
        title="Certifications by Tier"
        description="Tackle Required first, then Recommended alongside the trade-skill work. Advanced credentials come after you're running jobs solo."
      />

      <div className="space-y-10">
        {GROUPS.map((group) => {
          const certs = CERTS.filter((c) => c.tier === group.tier)
          const colors = TIER_COLORS[group.tier]
          return (
            <div key={group.tier}>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`inline-flex items-center gap-1.5 ${colors.bg} ${colors.text} text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${colors.solid}`} />
                  {group.title}
                </span>
                <p className="text-sm text-stone-500">{group.blurb}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certs.map((cert) => (
                  <CertCard key={cert.id} cert={cert} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function CertCard({ cert }: { cert: Cert }) {
  const colors = TIER_COLORS[cert.tier]
  return (
    <div
      className={`group relative rounded-2xl bg-white border border-stone-200 p-5 flex flex-col gap-3 transition-all hover:shadow-sm hover:-translate-y-px border-l-4 ${colors.border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 ${colors.bg} ${colors.text} text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full`}
        >
          {TIER_LABEL[cert.tier]}
        </span>
        <span className="font-mono text-xl font-bold text-stone-900 leading-none">
          {cert.cost}
        </span>
      </div>

      <h3 className="text-base font-bold text-stone-900 leading-snug">
        {cert.name}
      </h3>

      <div className="flex flex-wrap gap-1.5">
        {cert.formats.map((f) => (
          <span
            key={f}
            className="text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-600 px-2 py-0.5 rounded"
          >
            {f}
          </span>
        ))}
        <span className="text-[10px] font-bold uppercase tracking-wider bg-stone-50 text-stone-500 border border-stone-200 px-2 py-0.5 rounded">
          {cert.timing}
        </span>
      </div>

      <p className="text-sm text-stone-500 leading-relaxed flex-1">
        {cert.description}
      </p>

      {cert.renewalNote && (
        <p className="flex items-center gap-1.5 text-[11px] text-stone-500 bg-stone-50 border border-stone-200 rounded-md px-2 py-1">
          <RefreshCw className="h-3 w-3 shrink-0" aria-hidden />
          {cert.renewalNote}
        </p>
      )}

      <div className="flex items-end justify-between gap-3 pt-2 border-t border-stone-100">
        <p className="text-xs text-stone-500 leading-snug flex-1">
          {cert.provider}
        </p>
        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-blue-600 text-xs font-bold bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1"
        >
          Open
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </div>
    </div>
  )
}
