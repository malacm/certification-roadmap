'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

export type Tab = 'mateo' | 'dad'

const STORAGE_KEY = 'trublue-roadmap-tab-v1'

interface TabState {
  tab: Tab
  setTab: (t: Tab) => void
  hydrated: boolean
}

const TabContext = createContext<TabState | null>(null)

function readInitialTab(): Tab {
  if (typeof window === 'undefined') return 'mateo'
  const hash = window.location.hash.replace('#', '')
  if (hash === 'dad' || hash === 'mateo') return hash
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dad' || stored === 'mateo') return stored
  } catch {
    // ignore
  }
  return 'mateo'
}

export function TabProvider({ children }: { children: React.ReactNode }) {
  const [tab, setTabState] = useState<Tab>('mateo')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setTabState(readInitialTab())
    setHydrated(true)
  }, [])

  const setTab = useCallback((t: Tab) => {
    setTabState(t)
    try {
      localStorage.setItem(STORAGE_KEY, t)
    } catch {
      // ignore
    }
  }, [])

  return (
    <TabContext.Provider value={{ tab, setTab, hydrated }}>
      {children}
    </TabContext.Provider>
  )
}

export function useTab() {
  const ctx = useContext(TabContext)
  if (!ctx) throw new Error('useTab must be used inside TabProvider')
  return ctx
}
