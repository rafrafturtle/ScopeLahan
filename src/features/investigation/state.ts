import type { PracticeCase } from './case'
import { evaluateAnswer, isRectangle } from './geometry'
import type { Evaluation, Rectangle } from './geometry'
import { caseThreshold } from './scoring'

export interface ExerciseState {
  phase: 'loading' | 'ready' | 'selected' | 'submitted' | 'error'
  selection: Rectangle | null
  choice: string | null
  result: Evaluation | null
  attempt: number
}

export const initialExerciseState: ExerciseState = {
  phase: 'loading', selection: null, choice: null, result: null, attempt: 0,
}

export type ExerciseAction =
  | { type: 'image-ready' } | { type: 'image-error' } | { type: 'retry' } | { type: 'reload-image' }
  | { type: 'select'; value: Rectangle | null }
  | { type: 'classify'; value: string } | { type: 'submit' }

export function reduceExercise(state: ExerciseState, action: ExerciseAction, exercise: PracticeCase): ExerciseState {
  if (action.type === 'reload-image') return { ...state, attempt: state.attempt + 1 }
  if (action.type === 'retry') return { ...initialExerciseState, attempt: state.attempt + 1 }
  if (state.phase === 'submitted') return state
  if (action.type === 'image-error') return { ...initialExerciseState, attempt: state.attempt, phase: 'error' }
  if (action.type === 'image-ready') return state.phase === 'loading' ? { ...state, phase: isRectangle(state.selection) ? 'selected' : 'ready' } : state
  if (state.phase === 'loading' || state.phase === 'error') return state
  if (action.type === 'select') return {
    ...state, phase: isRectangle(action.value) ? 'selected' : 'ready',
    selection: isRectangle(action.value) ? { ...action.value } : null, choice: null,
  }
  if (action.type === 'classify' && state.phase === 'selected'
    && exercise.options.some(option => option.id === action.value)) return { ...state, choice: action.value }
  if (action.type === 'submit' && state.phase === 'selected' && state.choice) {
    const result = evaluateAnswer(state.selection, exercise.target, state.choice, exercise.correctOptionId, caseThreshold(exercise))
    if (result.valid) return { ...state, phase: 'submitted', result }
  }
  return state
}
