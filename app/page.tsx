import { ProgressProvider } from '@/lib/progress'
import { ProgressBar } from '@/components/ProgressBar'
import { Header } from '@/components/Header'
import { CostSummary } from '@/components/CostSummary'
import { PhaseTimeline } from '@/components/PhaseTimeline'
import { CertSection } from '@/components/CertSection'
import { CostTable } from '@/components/CostTable'
import { GatewaySection } from '@/components/GatewaySection'
import { PhaseChecklist } from '@/components/PhaseChecklist'
import { ResourceGrid } from '@/components/ResourceGrid'
import { SidebarNav, MobileProgressPill } from '@/components/SidebarNav'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <ProgressProvider>
      <div className="min-h-screen bg-stone-50">
        <ProgressBar />
        <Header />
        <CostSummary />

        <div className="max-w-[1100px] mx-auto px-6 pt-20 pb-12">
          <div className="flex gap-12">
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

        <Footer />
        <MobileProgressPill />
      </div>
    </ProgressProvider>
  )
}
