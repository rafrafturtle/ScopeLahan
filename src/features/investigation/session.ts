import type { PracticeCase } from './case'
import type { ExerciseState } from './state'
import type { Evaluation, Rectangle } from './geometry'
import { isRectangle } from './geometry'

export interface SavedAttempt {
  readonly caseId: string
  readonly selection: Readonly<Rectangle>
  readonly choice: string
  readonly result: Readonly<Evaluation>
}

export interface SessionState {
  phase: 'intro' | 'case' | 'summary' | 'review'
  attempts: readonly SavedAttempt[]
  reviewIndex: number | null
}
export const initialSessionState: SessionState = { phase: 'intro', attempts: [], reviewIndex: null }
export type SessionAction = { type: 'start' } | { type: 'advance'; exerciseState: ExerciseState }
  | { type: 'review'; index: number } | { type: 'close-review' } | { type: 'restart' }

export function saveSubmittedAttempt(exercise: PracticeCase, state: ExerciseState): SavedAttempt | null {
  if (state.phase !== 'submitted' || !isRectangle(state.selection) || !state.result?.valid
    || !Number.isFinite(state.result.iou) || state.result.iou < 0 || state.result.iou > 1
    || !state.choice || !exercise.options.some(option => option.id === state.choice)) return null
  return Object.freeze({
    caseId: exercise.id, choice: state.choice,
    selection: Object.freeze({ ...state.selection }), result: Object.freeze({ ...state.result }),
  })
}

export function reduceSession(state: SessionState, action: SessionAction, cases: readonly PracticeCase[]): SessionState {
  if (action.type === 'restart') return { ...initialSessionState, attempts: [] }
  if (action.type === 'start' && state.phase === 'intro' && cases.length > 0) return { ...state, phase: 'case' }
  if (action.type === 'advance' && state.phase === 'case') {
    const exercise = cases[state.attempts.length]
    const saved = exercise && saveSubmittedAttempt(exercise, action.exerciseState)
    if (!saved) return state
    const attempts = [...state.attempts, saved]
    return { phase: attempts.length === cases.length ? 'summary' : 'case', attempts, reviewIndex: null }
  }
  if (action.type === 'review' && state.phase === 'summary' && Number.isInteger(action.index) && state.attempts[action.index]) {
    return { ...state, phase: 'review', reviewIndex: action.index }
  }
  if (action.type === 'close-review' && state.phase === 'review') return { ...state, phase: 'summary', reviewIndex: null }
  return state
}

export function summarizeAttempts(attempts: readonly SavedAttempt[]) {
  return {
    completed: attempts.length,
    locations: attempts.filter(attempt => attempt.result.locationCorrect).length,
    classifications: attempts.filter(attempt => attempt.result.classificationCorrect).length,
    both: attempts.filter(attempt => attempt.result.fullyCorrect).length,
  }
}

export function recommendedMaterials(attempts: readonly SavedAttempt[]) {
  const links: { to: string; label: string }[] = []
  if (attempts.some(attempt => !attempt.result.locationCorrect)) links.push({ to: '/materi/membaca-petunjuk-pada-citra', label: 'Menentukan batas objek dari petunjuk visual' })
  if (attempts.some(attempt => !attempt.result.classificationCorrect)) links.push({ to: '/materi/mengenal-lahan-basah', label: 'Mengenali jenis dan konteks lahan basah' })
  return links
}
