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

const STORAGE_KEY = 'trublue-roadmap-v1'

interface ProgressState {
  done: Record<string, boolean>
  toggle: (id: string) => void
  isDone: (id: string) => boolean
  completedCount: number
  totalCount: number
  hydrated: boolean
  phaseCompletion: (phaseId: string) => { done: number; total: number }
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
        if (parsed && typeof parsed === 'object') {
          setDone(parsed)
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
    } catch {
      // quota exceeded or storage unavailable — silent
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
    (phaseId: string) => {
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

  const completedCount = useMemo(() => {
    let count = 0
    for (const phase of PHASES) {
      for (let i = 0; i < phase.tasks.length; i++) {
        if (done[taskId(phase.id, i)]) count++
      }
    }
    return count
  }, [done])

  const totalCount = totalTaskCount()

  return (
    <ProgressContext.Provider
      value={{
        done,
        toggle,
        isDone,
        completedCount,
        totalCount,
        hydrated,
        phaseCompletion,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider')
  }
  return ctx
}
