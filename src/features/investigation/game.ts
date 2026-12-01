import type { PracticeCase } from './case'
import { caseRef, resolveCase } from './caseRegistry'
import type { CaseRef } from './caseRegistry'
import { EVALUATION_VERSION } from './persistence'
import { evaluateAnswer, LOCATION_THRESHOLD } from './geometry'
import { initialExerciseState } from './state'
import type { ExerciseState } from './state'
import { saveSubmittedAttempt } from './session'
import type { SavedAttempt } from './session'
import { caseThreshold, CASE_EVALUATION_VERSION } from './scoring'

export const ATTEMPT_LIMIT = 40
export interface GameAttempt extends SavedAttempt { readonly challenge: number; readonly revision: string; readonly submittedAt: string }
export interface GameRun {
  kind: 'random-first-error-v1'
  id: string; createdAt: string; updatedAt: string; finishedAt: string | null
  pool: CaseRef[]; queue: CaseRef[]; cursor: number; cycle: number; previousCycleLastId: string | null
  sequence?: { version: 'three-photo-gap-v1'; previousImages: string[] }
  evaluation: { version: typeof EVALUATION_VERSION; threshold: number } | { version: typeof CASE_EVALUATION_VERSION; cases: { id: string; revision: string; threshold: number }[] }
  phase: 'playing' | 'feedback' | 'over' | 'abandoned'
  attempted: number; streak: number; attempts: readonly GameAttempt[]
  current: { phase: 'draft' | 'submitted'; selection: ExerciseState['selection']; choice: string | null; result: ExerciseState['result'] }
}
export type GameAction = { type: 'exercise'; challenge: number; state: ExerciseState } | { type: 'next'; challenge: number } | { type: 'abandon' }
const draft = (): GameRun['current'] => ({ phase: 'draft', selection: null, choice: null, result: null })

export function shuffleCycle(pool: readonly CaseRef[], previous: string | null, random: () => number = Math.random): CaseRef[] {
  const queue = pool.map(ref => ({ ...ref }))
  function draw(count: number) {
    const value = random()
    if (!Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Random value must be in [0,1)')
    return Math.floor(value * count)
  }
  for (let i = queue.length - 1; i > 0; i--) {
    const j = draw(i + 1)
    ;[queue[i], queue[j]] = [queue[j], queue[i]]
  }
  if (queue.length > 1 && queue[0].id === previous) {
    const other = 1 + draw(queue.length - 1)
    ;[queue[0], queue[other]] = [queue[other], queue[0]]
  }
  return queue
}
// Source identity also groups different crops of the same scene.
export const photoIdentity = (ref: CaseRef) => resolveCase(ref)!.sourceArticle
export function shufflePhotoCycle(pool: readonly CaseRef[], previousImages: readonly string[], random: () => number = Math.random): CaseRef[] {
  if (pool.length < 4 || new Set(pool.map(photoIdentity)).size !== pool.length) throw new RangeError('Three-photo gap requires at least four distinct source images')
  const remaining = shuffleCycle(pool, null, random), queue: CaseRef[] = [], recent = [...previousImages]
  while (remaining.length) {
    const index = remaining.findIndex(ref => !recent.includes(photoIdentity(ref)))
    if (index < 0) throw new RangeError('No image satisfies the three-photo gap')
    const [ref] = remaining.splice(index, 1)
    queue.push(ref); recent.push(photoIdentity(ref))
    if (recent.length > 3) recent.shift()
  }
  return queue
}
export function createGame(id: string, now: string, cases: readonly PracticeCase[], random: () => number = Math.random): GameRun | null {
  if (!cases.length) return null
  const pool = cases.map(caseRef)
  const sequence = pool.length >= 4 && new Set(pool.map(photoIdentity)).size === pool.length
    ? { version: 'three-photo-gap-v1' as const, previousImages: [] as string[] } : undefined
  return { kind: 'random-first-error-v1', id, createdAt: now, updatedAt: now, finishedAt: null,
    pool, ...(sequence ? { sequence } : {}), queue: sequence ? shufflePhotoCycle(pool, [], random) : shuffleCycle(pool, null, random), cursor: 0, cycle: 0, previousCycleLastId: null,
    evaluation: cases.some(exercise => exercise.locationAssessment)
      ? { version: CASE_EVALUATION_VERSION, cases: cases.map(exercise => ({ ...caseRef(exercise), threshold: caseThreshold(exercise) })) }
      : { version: EVALUATION_VERSION, threshold: LOCATION_THRESHOLD },
    phase: 'playing', attempted: 0, streak: 0, attempts: [], current: draft() }
}
export function gameExercise(run: GameRun) { return resolveCase(run.queue[run.cursor])! }
export function restoreGameExercise(run: GameRun): ExerciseState {
  return { ...initialExerciseState, ...run.current, phase: run.current.phase === 'submitted' ? 'submitted' : 'loading' }
}
export function transitionGame(run: GameRun, action: GameAction, now: string, random: () => number = Math.random): GameRun {
  if (run.phase === 'over' || run.phase === 'abandoned') return run
  if (action.type === 'abandon') return { ...run, phase: 'abandoned', updatedAt: now, finishedAt: now }
  if (action.challenge !== run.cycle * run.pool.length + run.cursor + 1) return run
  if (action.type === 'next') {
    if (run.phase !== 'feedback') return run
    const wrapped = run.cursor === run.queue.length - 1
    const previous = run.queue[run.cursor].id
    const previousImages = wrapped && run.sequence ? run.queue.slice(-3).map(photoIdentity) : run.sequence?.previousImages
    return { ...run, updatedAt: now, phase: 'playing', current: draft(), cursor: wrapped ? 0 : run.cursor + 1,
      cycle: run.cycle + +wrapped, previousCycleLastId: wrapped ? previous : run.previousCycleLastId,
      ...(run.sequence ? { sequence: { ...run.sequence, previousImages: previousImages! } } : {}),
      queue: wrapped ? run.sequence ? shufflePhotoCycle(run.pool, previousImages!, random) : shuffleCycle(run.pool, previous, random) : run.queue }
  }
  if (run.phase !== 'playing') return run
  const state = action.state
  if (state.phase !== 'submitted') return { ...run, updatedAt: now, current: { phase: 'draft', selection: state.selection ? { ...state.selection } : null, choice: state.choice, result: null } }
  const exercise = gameExercise(run)
  const result = evaluateAnswer(state.selection, exercise.target, state.choice, exercise.correctOptionId, caseThreshold(exercise))
  const saved = saveSubmittedAttempt(exercise, { ...state, result })
  if (!saved) return run
  const attempt = Object.freeze({ ...saved, challenge: run.attempted + 1, revision: exercise.revision, submittedAt: now })
  const correct = attempt.result.fullyCorrect
  return { ...run, updatedAt: now, finishedAt: correct ? null : now, phase: correct ? 'feedback' : 'over',
    attempted: run.attempted + 1, streak: run.streak + +correct,
    attempts: [...run.attempts, attempt].slice(-ATTEMPT_LIMIT),
    current: { phase: 'submitted', selection: attempt.selection, choice: attempt.choice, result: attempt.result } }
}
