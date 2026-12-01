import { useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PracticeCase } from './case'
import { CaseImage } from './CaseImage'
import { ExerciseSteps } from './ExerciseSteps'
import { ExerciseFeedback } from './ExerciseFeedback'
import { initialExerciseState, reduceExercise } from './state'
import type { ExerciseAction, ExerciseState } from './state'
import { saveSubmittedAttempt } from './session'
import { initialFeedbackPresentation, reduceFeedbackPresentation } from './feedbackPresentation'
import { OutcomeDialog } from './OutcomeDialog'
import { caseThreshold } from './scoring'
import './practice.css'

export function CaseExercise({ exercise, onAdvance, initialState = initialExerciseState, onStateChange, game, children }: {
  exercise: PracticeCase; onAdvance?: (state: ExerciseState) => void; initialState?: ExerciseState; onStateChange?: (state: ExerciseState) => void
  game: { onRestart: () => void; ended?: boolean; streak: number }
  children?: ReactNode
}) {
  const [state, rawDispatch] = useReducer((current: ExerciseState, action: ExerciseAction) => reduceExercise(current, action, exercise), initialState)
  const [presentation, present] = useReducer(reduceFeedbackPresentation, initialFeedbackPresentation(initialState.phase === 'submitted'))
  function dispatch(action: ExerciseAction) {
    const next = reduceExercise(state, action, exercise)
    rawDispatch(action)
    if (action.type === 'submit' && next !== state && next.phase === 'submitted') present('submit')
    if (next !== state && ['select', 'classify', 'submit', 'image-error', 'retry'].includes(action.type)) onStateChange?.(next)
  }
  const submitted = state.phase === 'submitted'
  const saved = submitted ? saveSubmittedAttempt(exercise, state) : null
  const Heading = game.ended ? 'h2' : 'h1'
  useEffect(() => {
    if (state.attempt > 0) {
      const heading = document.querySelector('h1')
      heading?.focus({ preventScroll: true })
      heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [state.attempt])

  return <>
    <header className="page-intro practice-intro"><Heading tabIndex={-1}>{exercise.title}</Heading></header>
    {children}
    <ExerciseSteps phase={state.phase} />
    <div className="exercise-layout" style={{ maxWidth: exercise.image.width + 320 }}>
      <CaseImage exercise={exercise} selection={state.selection} submitted={submitted} attempt={state.attempt}
        onChange={value => dispatch({ type: 'select', value })}
        onImageStatus={status => dispatch({ type: status === 'ready' ? 'image-ready' : 'image-error' })}
        onReload={() => dispatch({ type: submitted ? 'reload-image' : 'retry' })} />
      <aside className="exercise-panel">
        {saved ? <>
          <ExerciseFeedback exercise={exercise} attempt={saved} focusOnMount={false} />
          {!saved.result.fullyCorrect ? <button type="button" className="button primary retry-button" onClick={game.onRestart}>Main lagi</button> : onAdvance && <button type="button" className="button primary retry-button" onClick={() => onAdvance(state)}>Lanjutkan <ArrowRight size={18} aria-hidden="true" /></button>}
          <button type="button" className="button secondary outcome-reopen" onClick={() => present('reopen')}>Lihat hasil</button>
        </> : <>
          <h2>Panduan seleksi</h2><p className="target-instructions">{exercise.instructions}</p>
          <p className="phase-status" role="status">{state.phase === 'loading' ? 'Memuat citra. Seleksi belum tersedia.' : state.phase === 'error' ? 'Citra gagal dimuat. Gunakan Muat ulang citra di bawah gambar.' : state.phase === 'ready' ? 'Citra siap. Buat seleksi terlebih dahulu.' : 'Seleksi tersedia. Pilih jenis objek.'}</p>
          <form onSubmit={event => { event.preventDefault(); dispatch({ type: 'submit' }) }}>
            <fieldset className="classification" disabled={state.phase !== 'selected'}><legend>Objek apa yang kamu tandai?</legend>
              {exercise.options.map(option => <label key={option.id}><input type="radio" name="classification" value={option.id} checked={state.choice === option.id} onChange={() => dispatch({ type: 'classify', value: option.id })} /><span>{option.label}</span></label>)}
            </fieldset>
            <button type="submit" className="button primary submit-answer" disabled={state.phase !== 'selected' || !state.choice}>Kirim Jawaban <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
          {exercise.locationAssessment?.policy === 'reference-box-variants-v2' && <p className="practice-note">Bingkai seluruh objek sesuai petunjuk. Kotak tidak harus sama persis: patokan ukuran menguji lebar dan tinggi 20% lebih kecil atau lebih besar dengan pusat sama sejauh masih muat di citra. Posisi tetap berpengaruh; membingkai seluruh foto tidak otomatis benar.</p>}
          <p className="practice-note">Ambang lokasi foto ini: {(caseThreshold(exercise) * 100).toFixed(1).replace('.', ',')}% IoU. Lokasi dan jenis objek harus tepat. Kesalahan pertama mengakhiri permainan.</p>
        </>}
        <Link className="back-link" to="/materi"><ArrowLeft size={17} aria-hidden="true" />Tinjau materi</Link>
      </aside>
    </div>
    <OutcomeDialog open={presentation.open} result={state.result} streak={game.streak} onDismiss={() => present('dismiss')}
      onAdvance={() => onAdvance?.(state)} onRestart={game.onRestart} />
  </>
}

