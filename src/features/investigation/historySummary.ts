import type { GameRun } from './game'
import { inspectGame } from './gameStorage'
import type { GameData } from './gameStorage'
import { recordId } from './persistence'

export interface HistoryEntry {
  index: number
  id: string | null
  record: GameRun | null
  issue: string | null
}

export function summarizeGameHistory(data: GameData) {
  const entries: HistoryEntry[] = data.completed.map((raw, index) => {
    const { record, issue } = inspectGame(raw)
    return { index, id: recordId(raw), record: record?.phase === 'over' || record?.phase === 'abandoned' ? record : null, issue }
  })
  const games = entries.filter((entry): entry is HistoryEntry & { record: GameRun } => entry.record !== null)
    .sort((a, b) => b.record.finishedAt!.localeCompare(a.record.finishedAt!) || a.index - b.index)
  const best = [...games].sort((a, b) => b.record.streak - a.record.streak
    || b.record.finishedAt!.localeCompare(a.record.finishedAt!))[0] ?? null
  return {
    best,
    recent: games.slice(0, 5),
    older: games.slice(5),
    unavailable: entries.filter(entry => entry.record === null),
  }
}
