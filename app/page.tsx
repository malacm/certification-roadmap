import { ProgressProvider } from '@/lib/progress'
import { TabProvider } from '@/lib/tab'
import { ProgressBar } from '@/components/ProgressBar'
import { Header } from '@/components/Header'
import { TabSwitcher } from '@/components/TabSwitcher'
import { ActiveTabView } from '@/components/ActiveTabView'
import { MobileProgressPill } from '@/components/SidebarNav'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <ProgressProvider>
      <TabProvider>
        <div className="min-h-screen bg-stone-50">
          <ProgressBar />
          <Header />
          <TabSwitcher />
          <ActiveTabView />
        </div>
        <Footer />
        <MobileProgressPill />
      </TabProvider>
    </ProgressProvider>
  )
}
