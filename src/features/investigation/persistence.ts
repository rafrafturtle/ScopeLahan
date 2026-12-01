import { sessionCases } from './case'
import { evaluateAnswer, isRectangle, LOCATION_THRESHOLD } from './geometry'
import type { Evaluation, Rectangle } from './geometry'
import { initialExerciseState } from './state'
import type { ExerciseState } from './state'
import { reduceSession } from './session'
import type { SavedAttempt } from './session'

export const STORAGE_KEY = 'scopelahan.learning.v1'
export const SCHEMA_VERSION = 1
export const EVALUATION_VERSION = 'rectangle-iou-v1'
export const RETENTION_LIMIT = 20
export interface LocalSession {
  id: string
  createdAt: string
  updatedAt: string
  completedAt: string | null
  cases: { id: string; revision: string }[]
  evaluation: { version: string; threshold: number }
  index: number
  phase: 'case' | 'summary'
  attempts: readonly SavedAttempt[]
  current: { phase: 'draft' | 'submitted'; selection: Rectangle | null; choice: string | null; result: Evaluation | null } | null
}
// Keep incompatible records untouched so later writes cannot silently replace their context.
export interface LearningData { version: 1; active: unknown; completed: unknown[] }
export const emptyLearningData = (): LearningData => ({ version: 1, active: null, completed: [] })
export interface StorageAdapter { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem(key: string): void }
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value)
const timestamp = (value: unknown): value is string => typeof value === 'string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value
export const recordId = (value: unknown): string | null => object(value) && typeof value.id === 'string' && /^[\w-]{1,100}$/.test(value.id) ? value.id : null

export function inspectRecord(value: unknown): { record: LocalSession | null; issue: string | null } {
  const invalid = { record: null, issue: 'Rekaman tidak valid dan tidak dapat dipulihkan.' }
  if (!object(value) || !recordId(value) || !timestamp(value.createdAt) || !timestamp(value.updatedAt)
    || Date.parse(value.updatedAt) < Date.parse(value.createdAt) || !Array.isArray(value.cases) || !object(value.evaluation)) return invalid
  if (value.cases.length !== sessionCases.length || value.cases.some((ref, index) => !object(ref)
    || ref.id !== sessionCases[index].id || ref.revision !== sessionCases[index].revision)
    || value.evaluation.version !== EVALUATION_VERSION || value.evaluation.threshold !== LOCATION_THRESHOLD) {
    return { record: null, issue: 'Kasus atau versi penilaian telah berubah. Pembahasan lama tidak tersedia.' }
  }
  if (!Number.isInteger(value.index) || !Array.isArray(value.attempts) || value.index !== value.attempts.length
    || (value.index as number) < 0 || (value.index as number) > sessionCases.length) return invalid
  const sameEvaluation = (actual: unknown, expected: Evaluation) => object(actual)
    && actual.valid === expected.valid && typeof actual.iou === 'number' && Number.isFinite(actual.iou)
    && actual.iou >= 0 && actual.iou <= 1
    && Math.abs(actual.iou - expected.iou) < 1e-12 && actual.locationCorrect === expected.locationCorrect
    && actual.classificationCorrect === expected.classificationCorrect && actual.fullyCorrect === expected.fullyCorrect
  const validAnswer = (answer: unknown, index: number) => {
    const exercise = sessionCases[index]
    return object(answer) && !!exercise && isRectangle(answer.selection)
      && exercise.options.some(option => option.id === answer.choice)
      && sameEvaluation(answer.result, evaluateAnswer(answer.selection, exercise.target, answer.choice, exercise.correctOptionId))
  }
  if (value.attempts.some((answer, index) => !object(answer) || answer.caseId !== sessionCases[index]?.id || !validAnswer(answer, index))) return invalid
  if (value.phase === 'summary') {
    if (value.index !== sessionCases.length || value.current !== null || !timestamp(value.completedAt)
      || Date.parse(value.completedAt) < Date.parse(value.createdAt) || Date.parse(value.completedAt) !== Date.parse(value.updatedAt)) return invalid
  } else if (value.phase === 'case') {
    if ((value.index as number) >= sessionCases.length || value.completedAt !== null || !object(value.current)) return invalid
    const draft = value.current
    if (draft.phase === 'submitted') { if (!validAnswer(draft, value.index as number)) return invalid }
    else if (draft.phase === 'draft') {
      if (draft.result !== null || (draft.selection !== null && !isRectangle(draft.selection))
        || (draft.choice !== null && (!draft.selection || !sessionCases[value.index as number].options.some(option => option.id === draft.choice)))) return invalid
    } else return invalid
  } else return invalid
  return { record: value as unknown as LocalSession, issue: null }
}

export function createLocalSession(id: string, now: string): LocalSession {
  return { id, createdAt: now, updatedAt: now, completedAt: null,
    cases: sessionCases.map(item => ({ id: item.id, revision: item.revision })),
    evaluation: { version: EVALUATION_VERSION, threshold: LOCATION_THRESHOLD },
    index: 0, phase: 'case', attempts: [], current: { phase: 'draft', selection: null, choice: null, result: null } }
}
export function restoreExercise(record: LocalSession): ExerciseState {
  const current = record.current
  if (!current) return { ...initialExerciseState }
  return { ...initialExerciseState, ...current, phase: current.phase === 'submitted' ? 'submitted' : 'loading' }
}
export function updateLocalSession(record: LocalSession, state: ExerciseState, now: string): LocalSession {
  if (record.phase !== 'case') return record
  return { ...record, updatedAt: now, current: { phase: state.phase === 'submitted' ? 'submitted' : 'draft',
    selection: state.selection ? { ...state.selection } : null, choice: state.choice, result: state.result ? { ...state.result } : null } }
}
export function advanceLocalSession(record: LocalSession, now: string): LocalSession {
  if (record.phase !== 'case') return record
  const next = reduceSession({ phase: 'case', attempts: record.attempts, reviewIndex: null }, { type: 'advance', exerciseState: restoreExercise(record) }, sessionCases)
  if (next.attempts === record.attempts) return record
  const attempts = next.attempts
  const done = attempts.length === record.cases.length
  return { ...record, updatedAt: now, completedAt: done ? now : null, attempts, index: attempts.length,
    phase: done ? 'summary' : 'case', current: done ? null : { phase: 'draft', selection: null, choice: null, result: null } }
}
export function putSession(data: LearningData, record: LocalSession): LearningData {
  if (record.phase === 'case') return { ...data, active: record }
  const completed = [...data.completed.filter(item => recordId(item) !== record.id), record]
    .sort((a, b) => {
      const time = (item: unknown) => object(item) && timestamp(item.completedAt) ? Date.parse(item.completedAt) : 0
      return time(b) - time(a)
    }).slice(0, RETENTION_LIMIT)
  return { ...data, active: recordId(data.active) === record.id ? null : data.active, completed }
}
export function removeCompleted(data: LearningData, index: number): LearningData {
  return { ...data, completed: data.completed.filter((_, position) => position !== index) }
}
export function loadLearning(storage: StorageAdapter): { data: LearningData; raw: string | null; issue: string | null } {
  let raw: string | null
  try { raw = storage.getItem(STORAGE_KEY) } catch {
    return { data: emptyLearningData(), raw: null, issue: 'Penyimpanan arsip sesi lama tidak tersedia. Rekaman permainan acak dikelola secara terpisah.' }
  }
  try {
    if (raw === null) return { data: emptyLearningData(), raw, issue: null }
    const parsed: unknown = JSON.parse(raw)
    if (!object(parsed) || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.completed)
      || !('active' in parsed) || parsed.completed.length > RETENTION_LIMIT) throw new Error('unsupported')
    return { data: { version: 1 as const, active: parsed.active, completed: parsed.completed }, raw, issue: null }
  } catch {
    return { data: emptyLearningData(), raw, issue: 'Arsip sesi lama tidak dapat dibaca atau versinya tidak didukung. Rekaman tetap dipertahankan sampai penghapusan yang disengaja; permainan acak menggunakan key terpisah.' }
  }
}
export function writeLearning(storage: StorageAdapter, expected: string | null, data: LearningData | null): { ok: boolean; raw: string | null; conflict: boolean } {
  try {
    if (storage.getItem(STORAGE_KEY) !== expected) return { ok: false, raw: expected, conflict: true }
    const raw = data ? JSON.stringify(data) : null
    if (raw === null) storage.removeItem(STORAGE_KEY)
    else storage.setItem(STORAGE_KEY, raw)
    return { ok: true, raw, conflict: false }
  } catch { return { ok: false, raw: expected, conflict: false } }
}
