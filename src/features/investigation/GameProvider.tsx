import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { GameContext } from './gameContext'
import { createGame, transitionGame } from './game'
import { playableCases } from './caseRegistry'
import { emptyGameData, GAME_STORAGE_KEY, inspectGame, loadGame, putGame, writeGame } from './gameStorage'
import type { GameData } from './gameStorage'

const storage = {
  getItem: (key: string) => window.localStorage.getItem(key),
  setItem: (key: string, value: string) => window.localStorage.setItem(key, value),
  removeItem: (key: string) => window.localStorage.removeItem(key),
}
export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => {
    const loaded = typeof window === 'undefined' ? { data: emptyGameData(), raw: null, issue: null } : loadGame(storage)
    return { ...loaded, blocked: !!loaded.issue, conflict: false }
  })
  const latest = useRef(state)
  function update(next: typeof state) { latest.current = next; setState(next) }
  useEffect(() => {
    function changed(event: StorageEvent) {
      if ((event.key === GAME_STORAGE_KEY || event.key === null) && event.newValue !== latest.current.raw) {
        const next = { ...latest.current, blocked: true, conflict: true }
        latest.current = next; setState(next)
      }
    }
    window.addEventListener('storage', changed)
    return () => window.removeEventListener('storage', changed)
  }, [])
  function commit(data: GameData | null, destructive = false) {
    const current = latest.current
    if (current.conflict || (current.blocked && !destructive)) {
      if (!destructive) update({ ...current, data: data ?? emptyGameData() })
      return false
    }
    const result = writeGame(storage, current.raw, data)
    if (result.ok) update({ data: data ?? emptyGameData(), raw: result.raw, issue: null, blocked: false, conflict: false })
    else update({ ...current, data: destructive ? current.data : data ?? emptyGameData(), blocked: true,
      conflict: result.conflict, issue: result.conflict ? current.issue : 'Permainan berjalan di memori tab. Penyimpanan gagal; rekaman browser tidak ditimpa.' })
    return result.ok
  }
  return <GameContext.Provider value={{ data: state.data, issue: state.issue, conflict: state.conflict,
    start: () => {
      if (latest.current.data.active !== null) return
      const run = createGame(crypto.randomUUID(), new Date().toISOString(), playableCases)
      if (run) commit(putGame(latest.current.data, run))
    },
    act: (id, action) => {
      // Read the latest active record so repeated callbacks cannot count submission twice.
      const run = inspectGame(latest.current.data.active).record
      if (!run || run.id !== id) return
      const next = transitionGame(run, action, new Date().toISOString())
      if (next !== run) commit(putGame(latest.current.data, next))
    },
    discardActive: () => commit({ ...latest.current.data, active: null }, true),
    deleteCompleted: index => commit({ ...latest.current.data, completed: latest.current.data.completed.filter((_, i) => i !== index) }, true),
    clear: () => commit(null, true),
  }}>{children}</GameContext.Provider>
}
