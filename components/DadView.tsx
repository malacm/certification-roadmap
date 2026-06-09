import { DadIntro } from './DadIntro'
import { DadChecklist } from './DadChecklist'
import { AdviceColumn } from './AdviceColumn'
import { SidebarNav } from './SidebarNav'

export function DadView() {
  return (
    <div className="max-w-[1100px] mx-auto px-6 pt-10 pb-12">
      <div className="flex gap-12">
        <SidebarNav />
        <main className="flex-1 min-w-0 space-y-20">
          <section id="dad-intro" className="scroll-mt-6">
            <DadIntro />
          </section>
          <section id="dad-handoff" className="scroll-mt-6">
            <DadChecklist />
          </section>
          <section id="dad-advice" className="scroll-mt-6">
            <AdviceColumn />
          </section>
        </main>
      </div>
    </div>
  )
}
