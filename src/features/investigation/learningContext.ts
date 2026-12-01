import { createContext, useContext } from 'react'
import type { LearningData, LocalSession } from './persistence'

export interface LearningStore {
  data: LearningData
  issue: string | null
  conflict: boolean
  put: (record: LocalSession) => void
  discardActive: () => boolean
  deleteCompleted: (index: number) => boolean
  clear: () => boolean
}
export const LearningContext = createContext<LearningStore | null>(null)
export function useLearning() {
  const context = useContext(LearningContext)
  if (!context) throw new Error('LearningProvider is required')
  return context
}
