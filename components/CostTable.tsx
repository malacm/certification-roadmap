import { COST_TABLE_ROWS, TIER_COLORS, TIER_LABEL } from '@/lib/data'
import { SectionHeader } from './SectionHeader'

function parseCost(c: string): number {
  const n = Number(c.replace(/[^0-9.]/g, ''))
  return Number.isFinite(n) ? n : 0
}

export function CostTable() {
  const requiredTotal = COST_TABLE_ROWS.filter((r) => r.tier === 'required').reduce(
    (s, r) => s + parseCost(r.cost),
    0,
  )
  const recommendedTotal = COST_TABLE_ROWS.filter(
    (r) => r.tier === 'recommended',
  ).reduce((s, r) => s + parseCost(r.cost), 0)
  const advancedTotal = COST_TABLE_ROWS.filter((r) => r.tier === 'advanced').reduce(
    (s, r) => s + parseCost(r.cost),
    0,
  )
  const grandTotal = requiredTotal + recommendedTotal + advancedTotal

  return (
    <div>
      <SectionHeader
        eyebrow="Line Items"
        title="Cost Breakdown"
        description="Every dollar — what it covers, what it gates, and which line items qualify for 529 funds."
      />

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-100 text-stone-500 text-[11px] uppercase tracking-widest">
                <th className="text-left font-bold px-4 py-3">Item</th>
                <th className="text-left font-bold px-4 py-3">Tier</th>
                <th className="text-left font-bold px-4 py-3 hidden sm:table-cell">
                  Format
                </th>
                <th className="text-right font-bold px-4 py-3">Cost</th>
              </tr>
            </thead>
            <tbody>
              {COST_TABLE_ROWS.map((row, i) => {
                const colors = TIER_COLORS[row.tier]
                return (
                  <tr
                    key={row.item}
                    className={i % 2 === 1 ? 'bg-stone-50' : 'bg-white'}
                  >
                    <td className="px-4 py-3 align-top">
                      <p className="font-bold text-stone-900">{row.item}</p>
                      <p className="text-xs text-stone-500 mt-0.5">{row.note}</p>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <span className={`h-2 w-2 rounded-full ${colors.solid}`} />
                        <span className={`${colors.text} font-bold`}>
                          {TIER_LABEL[row.tier]}
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top hidden sm:table-cell text-stone-500">
                      {row.format}
                    </td>
                    <td className="px-4 py-3 align-top text-right font-mono font-bold text-stone-900">
                      {row.cost}
                    </td>
                  </tr>
                )
              })}

              <SubtotalRow label="Required subtotal" total={requiredTotal} />
              <SubtotalRow label="Recommended subtotal" total={recommendedTotal} />
              <SubtotalRow label="Advanced subtotal" total={advancedTotal} />

              <tr className="bg-emerald-50">
                <td colSpan={3} className="px-4 py-3 text-sm text-emerald-800">
                  <span className="font-bold">529-eligible items</span>{' '}
                  <span className="text-emerald-700/80">
                    — Gateway tuition + CAPS designation (paid separately, see Gateway section)
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono font-bold text-emerald-800">
                  ~$2,690
                </td>
              </tr>

              <tr className="bg-brand-navy text-white">
                <td className="px-4 py-3">
                  <p className="font-bold uppercase tracking-widest text-[11px] text-amber-300">
                    Grand Total
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">
                    Certs + licensing only — Gateway tuition tracked separately
                  </p>
                </td>
                <td colSpan={2} className="px-4 py-3" />
                <td className="px-4 py-3 text-right font-mono font-bold text-2xl">
                  ~${grandTotal.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function SubtotalRow({ label, total }: { label: string; total: number }) {
  return (
    <tr className="bg-stone-100">
      <td colSpan={3} className="px-4 py-2 text-xs font-bold text-stone-600 uppercase tracking-wider">
        {label}
      </td>
      <td className="px-4 py-2 text-right font-mono font-bold text-stone-700">
        ~${total.toLocaleString()}
      </td>
    </tr>
  )
}
