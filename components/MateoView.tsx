import { CostSummary } from './CostSummary'
import { PhaseTimeline } from './PhaseTimeline'
import { CertSection } from './CertSection'
import { CostTable } from './CostTable'
import { GatewaySection } from './GatewaySection'
import { PhaseChecklist } from './PhaseChecklist'
import { ResourceGrid } from './ResourceGrid'
import { SidebarNav } from './SidebarNav'

export function MateoView() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 pt-10 pb-12">
      <CostSummary />

      <div className="flex gap-12 mt-16">
        <SidebarNav />
        <main className="flex-1 min-w-0 space-y-24">
          <section id="timeline" className="scroll-mt-6">
            <PhaseTimeline />
          </section>
          <section id="certifications" className="scroll-mt-6">
            <CertSection />
          </section>
          <section id="cost-table" className="scroll-mt-6">
            <CostTable />
          </section>
          <section id="gateway" className="scroll-mt-6">
            <GatewaySection />
          </section>
          <section id="checklist" className="scroll-mt-6">
            <PhaseChecklist />
          </section>
          <section id="resources" className="scroll-mt-6">
            <ResourceGrid />
          </section>
        </main>
      </div>
    </div>
  )
}
