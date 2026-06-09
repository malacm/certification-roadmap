'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { PHASES, totalTaskCount, taskId } from './data'
import { DAD_PHASES, totalDadTaskCount, dadTaskId } from './data-dad'

const STORAGE_KEY = 'trublue-roadmap-v1'

interface ScopeCounts {
  done: number
  total: number
}

interface ProgressState {
  done: Record<string, boolean>
  toggle: (id: string) => void
  isDone: (id: string) => boolean
  mateoCounts: ScopeCounts
  dadCounts: ScopeCounts
  hydrated: boolean
  phaseCompletion: (phaseId: string) => ScopeCounts
  dadPhaseCompletion: (phaseId: string) => ScopeCounts
}

const ProgressContext = createContext<ProgressState | null>(null)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') setDone(parsed)
      }
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
    } catch {
      // ignore
    }
  }, [done, hydrated])

  const toggle = useCallback((id: string) => {
    setDone((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = true
      return next
    })
  }, [])

  const isDone = useCallback((id: string) => Boolean(done[id]), [done])

  const phaseCompletion = useCallback(
    (phaseId: string): ScopeCounts => {
      const phase = PHASES.find((p) => p.id === phaseId)
      if (!phase) return { done: 0, total: 0 }
      const total = phase.tasks.length
      const doneCount = phase.tasks.reduce(
        (acc, _, i) => acc + (done[taskId(phaseId, i)] ? 1 : 0),
        0,
      )
      return { done: doneCount, total }
    },
    [done],
  )

  const dadPhaseCompletion = useCallback(
    (phaseId: string): ScopeCounts => {
      const phase = DAD_PHASES.find((p) => p.id === phaseId)
      if (!phase) return { done: 0, total: 0 }
      const total = phase.tasks.length
      const doneCount = phase.tasks.reduce(
        (acc, _, i) => acc + (done[dadTaskId(phaseId, i)] ? 1 : 0),
        0,
      )
      return { done: doneCount, total }
    },
    [done],
  )

  const mateoCounts = useMemo<ScopeCounts>(() => {
    let d = 0
    for (const phase of PHASES) {
      for (let i = 0; i < phase.tasks.length; i++) {
        if (done[taskId(phase.id, i)]) d++
      }
    }
    return { done: d, total: totalTaskCount() }
  }, [done])

  const dadCounts = useMemo<ScopeCounts>(() => {
    let d = 0
    for (const phase of DAD_PHASES) {
      for (let i = 0; i < phase.tasks.length; i++) {
        if (done[dadTaskId(phase.id, i)]) d++
      }
    }
    return { done: d, total: totalDadTaskCount() }
  }, [done])

  return (
    <ProgressContext.Provider
      value={{
        done,
        toggle,
        isDone,
        mateoCounts,
        dadCounts,
        hydrated,
        phaseCompletion,
        dadPhaseCompletion,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}

export function useActiveScopeCounts(
  scope: 'mateo' | 'dad',
): ScopeCounts & { hydrated: boolean } {
  const { mateoCounts, dadCounts, hydrated } = useProgress()
  const c = scope === 'dad' ? dadCounts : mateoCounts
  return { ...c, hydrated }
}
