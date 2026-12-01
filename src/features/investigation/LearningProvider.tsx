import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LearningContext } from './learningContext'
import { emptyLearningData, loadLearning, putSession, removeCompleted, STORAGE_KEY, writeLearning } from './persistence'
import type { LearningData } from './persistence'

const storage = {
  getItem: (key: string) => window.localStorage.getItem(key),
  setItem: (key: string, value: string) => window.localStorage.setItem(key, value),
  removeItem: (key: string) => window.localStorage.removeItem(key),
}
const unavailable = 'Penyimpanan arsip sesi lama tidak tersedia. Rekaman permainan acak dikelola secara terpisah.'

export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ data: LearningData; raw: string | null; issue: string | null; blocked: boolean; conflict: boolean }>(() => {
    const loaded = typeof window === 'undefined' ? { data: emptyLearningData(), raw: null, issue: null } : loadLearning(storage)
    return { ...loaded, blocked: !!loaded.issue, conflict: false }
  })
  const latest = useRef(state)
  function update(next: typeof state) { latest.current = next; setState(next) }
  useEffect(() => {
    function changed(event: StorageEvent) {
      if ((event.key === STORAGE_KEY || event.key === null) && event.newValue !== latest.current.raw) {
        const current = latest.current
        latest.current = { ...current, blocked: true, conflict: true }
        setState(latest.current)
      }
    }
    window.addEventListener('storage', changed)
    return () => window.removeEventListener('storage', changed)
  }, [])
  function commit(data: LearningData | null, destructive = false) {
    const current = latest.current
    if (current.conflict || (current.blocked && !destructive)) {
      if (!destructive) update({ ...current, data: data ?? emptyLearningData() })
      return false
    }
    const result = writeLearning(storage, current.raw, data)
    if (result.ok) update({ data: data ?? emptyLearningData(), raw: result.raw, issue: null, blocked: false, conflict: false })
    else update({ ...current, data: destructive ? current.data : data ?? emptyLearningData(), blocked: true,
      issue: result.conflict ? current.issue : unavailable, conflict: result.conflict })
    return result.ok
  }
  return <LearningContext.Provider value={{ data: state.data, issue: state.issue, conflict: state.conflict,
    put: record => { commit(putSession(latest.current.data, record)) },
    discardActive: () => commit({ ...latest.current.data, active: null }, true),
    deleteCompleted: index => commit(removeCompleted(latest.current.data, index), true),
    clear: () => commit(null, true),
  }}>{children}</LearningContext.Provider>
}
