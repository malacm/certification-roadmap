'use client'

import { useTab } from '@/lib/tab'
import { MateoView } from './MateoView'
import { DadView } from './DadView'

export function ActiveTabView() {
  const { tab } = useTab()
  return tab === 'dad' ? <DadView /> : <MateoView />
}
