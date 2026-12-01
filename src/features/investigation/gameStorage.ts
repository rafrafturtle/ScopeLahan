import { evaluateAnswer, isRectangle, LOCATION_THRESHOLD } from './geometry'
import type { Evaluation } from './geometry'
import { recordId, EVALUATION_VERSION } from './persistence'
import { caseThreshold, CASE_EVALUATION_VERSION } from './scoring'
import type { StorageAdapter } from './persistence'
import { caseRegistry, resolveCase } from './caseRegistry'
import { photoIdentity, ATTEMPT_LIMIT } from './game'
import type { GameRun, GameAttempt } from './game'

export const GAME_STORAGE_KEY = 'scopelahan.game.v1'
export const GAME_HISTORY_LIMIT = 20
export interface GameData { version: 1; active: unknown; completed: unknown[] }
export const emptyGameData = (): GameData => ({ version: 1, active: null, completed: [] })
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const time = (v: unknown): v is string => typeof v === 'string' && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v
const integer = (v: unknown) => Number.isSafeInteger(v) && (v as number) >= 0
function sameResult(value: unknown, expected: Evaluation) {
  return object(value) && value.valid === true && expected.valid && typeof value.iou === 'number' && Number.isFinite(value.iou) && value.iou >= 0 && value.iou <= 1
    && Math.abs(value.iou - expected.iou) < 1e-12 && value.locationCorrect === expected.locationCorrect
    && value.classificationCorrect === expected.classificationCorrect && value.fullyCorrect === expected.fullyCorrect
}
export function inspectGame(value: unknown): { record: GameRun | null; issue: string | null } {
  try {
    if (!object(value) || !recordId(value) || value.kind !== 'random-first-error-v1' || !time(value.createdAt) || !time(value.updatedAt)
      || value.updatedAt < value.createdAt || !Array.isArray(value.pool) || !value.pool.length || value.pool.length > 100
      || !Array.isArray(value.queue) || !object(value.evaluation)) throw Error('Rekaman permainan tidak valid atau versi penilaian tidak sesuai.')
    const run = value as unknown as GameRun
    if (run.pool.some(ref => !object(ref) || typeof ref.id !== 'string' || typeof ref.revision !== 'string' || !resolveCase(ref))) throw Error('Kasus atau revisi citra telah berubah. Koordinat lama tidak ditafsirkan ulang.')
    const evaluation = value.evaluation
    const legacy = evaluation.version === EVALUATION_VERSION && evaluation.threshold === LOCATION_THRESHOLD
      && run.pool.every(ref => caseThreshold(resolveCase(ref)!) === LOCATION_THRESHOLD)
    const perCase = evaluation.version === CASE_EVALUATION_VERSION && Array.isArray(evaluation.cases)
      && evaluation.cases.length === run.pool.length && evaluation.cases.every((entry, index) => object(entry)
        && entry.id === run.pool[index].id && entry.revision === run.pool[index].revision
        && entry.threshold === caseThreshold(resolveCase(run.pool[index])!))
    if (!legacy && !perCase) throw Error('Versi atau ambang penilaian tidak sesuai dengan revisi kasus tersimpan.')
    if (['playing','feedback'].includes(run.phase) && run.pool.some(ref => !caseRegistry.some(item => (item.eligible || item.recoverable) && item.exercise.id === ref.id && item.exercise.revision === ref.revision))) throw Error('Kelayakan kasus telah berubah; permainan lama tidak dilanjutkan dengan target pengganti.')
    if (new Set(run.pool.map(ref => ref.id)).size !== run.pool.length || run.queue.length !== run.pool.length
      || new Set(run.queue.map(ref => ref.id)).size !== run.pool.length
      || run.queue.some(ref => !object(ref) || !run.pool.some(item => item.id === ref.id && item.revision === ref.revision))) throw Error('Urutan kasus tidak valid.')
    if (!integer(run.cycle) || !integer(run.cursor) || run.cursor >= run.queue.length || !integer(run.attempted) || !integer(run.streak)
      || !integer(run.cycle * run.pool.length + run.cursor) || !['playing','feedback','over','abandoned'].includes(run.phase)
      || !object(run.current) || !Array.isArray(run.attempts) || run.attempts.length !== Math.min(run.attempted, ATTEMPT_LIMIT)) throw Error('Fase atau hitungan permainan tidak valid.')
    if (run.cycle === 0 ? run.previousCycleLastId !== null : !run.pool.some(ref => ref.id === run.previousCycleLastId)
      || (run.pool.length > 1 && run.queue[0].id === run.previousCycleLastId)) throw Error('Batas putaran tidak valid.')
    if (run.sequence !== undefined) {
      const sequence = run.sequence
      const images = run.pool.map(photoIdentity)
      if (!object(sequence) || sequence.version !== 'three-photo-gap-v1' || images.length < 4 || new Set(images).size !== images.length
        || !Array.isArray(sequence.previousImages) || sequence.previousImages.length !== (run.cycle ? 3 : 0)
        || new Set(sequence.previousImages).size !== sequence.previousImages.length || sequence.previousImages.some(key => !images.includes(key))
        || (run.cycle > 0 && sequence.previousImages.at(-1) !== photoIdentity(run.pool.find(ref => ref.id === run.previousCycleLastId)!))) throw Error('Konteks jeda foto tidak valid.')
      const recent = [...sequence.previousImages]
      for (const ref of run.queue) {
        const image = photoIdentity(ref)
        if (recent.includes(image)) throw Error('Foto terulang sebelum tiga foto berbeda.')
        recent.push(image); if (recent.length > 3) recent.shift()
      }
      for (let index = 0; index < run.attempts.length; index++) {
        const answer: GameAttempt = run.attempts[index]
        const ref = run.pool.find(ref => ref.id === answer?.caseId && ref.revision === answer?.revision)
        if (!ref) throw Error('Kasus jawaban tidak valid.')
        const key = photoIdentity(ref)
        if (run.attempts.slice(Math.max(0, index - 3), index).some(prior => {
          const priorRef = run.pool.find(item => item.id === prior.caseId && item.revision === prior.revision)
          return priorRef && photoIdentity(priorRef) === key
        })) throw Error('Riwayat melanggar jeda tiga foto.')
        const boundaryIndex = answer.challenge - run.cycle * run.pool.length + 2
        if (run.cycle > 0 && boundaryIndex >= 0 && boundaryIndex < 3 && key !== sequence.previousImages[boundaryIndex]) throw Error('Riwayat tidak cocok dengan batas jeda foto.')
      }
    } else if (run.pool.length >= 4 && new Set(run.pool.map(photoIdentity)).size === run.pool.length) throw Error('Kebijakan jeda foto tidak tersedia.')
    const submitted = run.current.phase === 'submitted'
    if (run.attempted !== run.cycle * run.pool.length + run.cursor + +submitted
      || run.streak !== run.attempted - +(run.phase === 'over')) throw Error('Hitungan tidak sesuai dengan urutan dan hasil.')
    const terminal = run.phase === 'over' || run.phase === 'abandoned'
    if (terminal ? !time(run.finishedAt) || run.finishedAt !== run.updatedAt : run.finishedAt !== null) throw Error('Waktu selesai tidak valid.')
    const validAnswer = (answer: GameAttempt | GameRun['current'], ref: { id: string; revision: string }) => {
      const item = resolveCase(ref)!
      return isRectangle(answer.selection) && item.options.some(option => option.id === answer.choice)
        && sameResult(answer.result, evaluateAnswer(answer.selection, item.target, answer.choice, item.correctOptionId, caseThreshold(item)))
    }
    let previousTime = run.createdAt
    const cycleIds = new Map<number, Set<string>>()
    for (let index = 0; index < run.attempts.length; index++) {
      const answer: GameAttempt = run.attempts[index]
      const ref = run.pool.find(ref => ref.id === answer?.caseId && ref.revision === answer?.revision)
      if (!object(answer) || !ref || answer.challenge !== run.attempted - run.attempts.length + index + 1
        || !time(answer.submittedAt) || answer.submittedAt < previousTime || answer.submittedAt > run.updatedAt || !validAnswer(answer, ref)
        || answer.result.fullyCorrect !== !(run.phase === 'over' && index === run.attempts.length - 1)) throw Error('Jawaban tersimpan tidak sesuai konteks penilaian.')
      const cycle = Math.floor((answer.challenge - 1) / run.pool.length)
      const prior = run.attempts[index - 1]
      if (prior && run.pool.length > 1 && prior.caseId === answer.caseId) throw Error('Kasus langsung terulang di batas putaran.')
      if (run.cycle > 0 && answer.challenge === run.cycle * run.pool.length && answer.caseId !== run.previousCycleLastId) throw Error('Kasus terakhir putaran sebelumnya tidak cocok.')
      const seen = cycleIds.get(cycle) ?? new Set<string>()
      if (seen.has(answer.caseId) || (cycle === run.cycle && answer.caseId !== run.queue[(answer.challenge - 1) % run.pool.length].id)) throw Error('Kasus berulang di dalam putaran.')
      seen.add(answer.caseId); cycleIds.set(cycle, seen); previousTime = answer.submittedAt
    }
    if (submitted) {
      const last = run.attempts.at(-1)
      if (run.phase === 'playing' || !last || !validAnswer(run.current, run.queue[run.cursor]) || last.caseId !== run.queue[run.cursor].id
        || !(['x','y','width','height'] as const).every(key => run.current.selection?.[key] === last.selection[key]) || run.current.choice !== last.choice
        || !sameResult(run.current.result, last.result)) throw Error('Feedback tidak sesuai jawaban terakhir.')
    } else if (run.current.phase !== 'draft' || !['playing','abandoned'].includes(run.phase) || run.current.result !== null
      || (run.current.selection !== null && !isRectangle(run.current.selection))
      || (run.current.choice !== null && (!run.current.selection || !resolveCase(run.queue[run.cursor])!.options.some(option => option.id === run.current.choice)))) throw Error('Draf tidak valid.')
    return { record: run, issue: null }
  } catch (error) { return { record: null, issue: error instanceof Error && !(error instanceof TypeError) ? error.message : 'Rekaman permainan tidak valid.' } }
}
export function putGame(data: GameData, run: GameRun): GameData {
  if (run.phase === 'playing' || run.phase === 'feedback') return { ...data, active: run }
  const completed = [...data.completed.filter(item => recordId(item) !== run.id), run]
    .sort((a, b) => String(object(b) ? b.finishedAt : '').localeCompare(String(object(a) ? a.finishedAt : ''))).slice(0, GAME_HISTORY_LIMIT)
  return { ...data, active: recordId(data.active) === run.id ? null : data.active, completed }
}
export function loadGame(storage: StorageAdapter): { data: GameData; raw: string | null; issue: string | null } {
  let raw: string | null = null
  try {
    raw = storage.getItem(GAME_STORAGE_KEY)
    if (raw === null) return { data: emptyGameData(), raw, issue: null }
    const parsed: unknown = JSON.parse(raw)
    if (!object(parsed) || parsed.version !== 1 || !('active' in parsed) || !Array.isArray(parsed.completed) || parsed.completed.length > GAME_HISTORY_LIMIT) throw Error()
    const ids = [parsed.active, ...parsed.completed].map(recordId).filter((id): id is string => id !== null)
    if (new Set(ids).size !== ids.length) throw Error('Duplicate run identity')
    return { data: { version: 1, active: parsed.active, completed: parsed.completed }, raw, issue: null }
  } catch { return { data: emptyGameData(), raw, issue: 'Penyimpanan permainan tidak tersedia atau rekamannya tidak terbaca. Permainan berjalan di memori; data tersimpan tidak ditimpa.' } }
}
export function writeGame(storage: StorageAdapter, expected: string | null, data: GameData | null) {
  try {
    if (storage.getItem(GAME_STORAGE_KEY) !== expected) return { ok: false, conflict: true, raw: expected }
    const raw = data ? JSON.stringify(data) : null
    if (raw === null) storage.removeItem(GAME_STORAGE_KEY)
    else storage.setItem(GAME_STORAGE_KEY, raw)
    return { ok: true, conflict: false, raw }
  } catch { return { ok: false, conflict: false, raw: expected } }
}
