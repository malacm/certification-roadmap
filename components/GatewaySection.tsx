import { ExternalLink, GraduationCap, ChevronDown, ListChecks } from 'lucide-react'
import { GATEWAY_COURSES, GATEWAY_ENROLL_STEPS } from '@/lib/data'

export function GatewaySection() {
  return (
    <div>
      <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white">
        <div className="bg-brand-navy px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-amber-300" aria-hidden />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Trade Skills · Local
              </p>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Gateway Technical College — Kenosha
              </h2>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            529-Eligible
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm text-stone-500 leading-relaxed mb-5">
            Four Carpentry program courses cover every TruBlue service line —
            decks, kitchens, baths, drywall, and stairs. Part-time enrollment
            fits around live job site work. Tuition (~$560/course) qualifies for
            529 plan withdrawals.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GATEWAY_COURSES.map((course) => (
              <div
                key={course.id}
                className="rounded-xl border border-stone-200 p-4 flex flex-col gap-2 bg-white"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-mono text-xs text-emerald-600 font-bold">
                    {course.courseNum}
                  </p>
                  {course.note && (
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                      {course.note}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-stone-900 leading-snug">
                  {course.name}
                </h3>
                <p className="text-sm text-stone-500 leading-relaxed flex-1">
                  {course.description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <p className="text-xs text-stone-400">
                    {course.credits} credits
                  </p>
                  <p className="font-mono text-sm font-bold text-stone-900">
                    {course.cost}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <details className="group mt-5 rounded-xl border border-stone-200 bg-stone-50 overflow-hidden">
            <summary className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer list-none hover:bg-stone-100 transition-colors">
              <span className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-md bg-white border border-stone-200 flex items-center justify-center">
                  <ListChecks className="h-4 w-4 text-stone-600" aria-hidden />
                </span>
                <span className="text-sm font-bold text-stone-900">
                  How to enroll — step by step
                </span>
              </span>
              <ChevronDown
                className="h-4 w-4 text-stone-400 transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ol className="px-4 pb-4 pt-1 space-y-3">
              {GATEWAY_ENROLL_STEPS.map((step, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-lg bg-white border border-stone-200 p-3"
                >
                  <span className="h-6 w-6 shrink-0 rounded-full bg-emerald-100 text-emerald-700 font-mono font-bold text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-stone-900 text-sm leading-snug">
                      {step.title}
                    </p>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {step.body}
                    </p>
                    {step.link && (
                      <a
                        href={step.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                      >
                        {step.link.label}
                        <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </details>

          <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-emerald-800 leading-relaxed">
              <span className="font-bold">529 funds qualify here.</span>{' '}
              Gateway is an accredited public institution — tuition and required
              fees are eligible withdrawals. Confirm with your plan
              administrator before paying out of pocket.
            </p>
            <a
              href="https://www.gtc.edu/programs/technical-diplomas/building-trades-carpentry"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 bg-white border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors"
            >
              gtc.edu/carpentry
              <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
