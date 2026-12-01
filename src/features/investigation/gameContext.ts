import { createContext, useContext } from 'react'
import type { GameData } from './gameStorage'
import type { GameAction } from './game'

export interface GameStore {
  data: GameData; issue: string | null; conflict: boolean
  start: () => void
  act: (id: string, action: GameAction) => void
  discardActive: () => boolean
  deleteCompleted: (index: number) => boolean
  clear: () => boolean
}
export const GameContext = createContext<GameStore | null>(null)
export function useGame() {
  const store = useContext(GameContext)
  if (!store) throw Error('GameProvider is required')
  return store
}
