import { useEffect, useReducer, useRef } from 'react'
import { Link } from 'react-router-dom'
import { materials } from './content'
import { knowledgeQuestions } from './checks'
import { initialCheckState, isCheckCorrect, reduceCheck, summarizeCheck } from './checkState'
import type { CheckAction, CheckState } from './checkState'
import './checks.css'

export function KnowledgeCheck({ chapterId }: { chapterId: string }) {
  const questions = knowledgeQuestions.filter(question => question.chapterId === chapterId)
  const [state, dispatch] = useReducer((current: CheckState, action: CheckAction) => reduceCheck(current, action, questions), initialCheckState)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (state.phase === 'intro') return
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [state.phase, state.index, state.run])
  const question = questions[state.index]
  if (!question) return null
  const submitted = state.phase === 'feedback'
  const answer = state.answers.find(item => item.questionId === question.id)
  const summary = summarizeCheck(state, questions)
  const section = materials.find(material => material.slug === chapterId)?.sections.find(item => item.id === question.sectionId)
  const image = question.image
  return <section className="knowledge-check" aria-labelledby="check-heading">
    <h2 id="check-heading" tabIndex={-1}>Cek pemahaman bab</h2>
    <p className="small-print">Opsional · {questions.length} pertanyaan · Terpisah dari permainan penyelidikan. Bisa diulang; jawaban hanya di memori dan hilang saat berpindah bab atau memuat ulang. Bukan pelacakan penguasaan.</p>
    {state.run > 1 && <p className="check-repeat">Pengulangan cek bab ke-{state.run}. Kamu sudah melihat pertanyaan sebelumnya.</p>}
    {state.phase === 'intro' ? <button type="button" className="button secondary" onClick={() => dispatch({ type: 'start' })}>Mulai cek pemahaman</button>
      : state.phase === 'summary' ? <div className="check-summary">
        <h3 ref={heading} tabIndex={-1}>Ringkasan cek bab</h3>
        <p>{summary.completed} pertanyaan ditinjau. Jawaban pertama pada putaran ini: {summary.firstCorrect} tepat. Jawaban terakhir setelah pengulangan: {summary.latestCorrect} tepat. {summary.retried} pertanyaan dicoba ulang.</p>
        <p>Hasil ini untuk meninjau alasanmu, bukan nilai sesi atau bukti penguasaan. Gunakan tautan berikut untuk membaca kembali.</p>
        <ul>{questions.map(item => <li key={item.id}><Link to={`/materi/${chapterId}#${item.sectionId}`}>{item.objective}</Link></li>)}</ul>
        <button type="button" className="button secondary" onClick={() => dispatch({ type: 'restart' })}>Ulangi cek bab</button>
      </div> : <>
        <h3 ref={submitted ? undefined : heading} tabIndex={-1}>Pertanyaan {state.index + 1} dari {questions.length}</h3>
        <p className="small-print">Tujuan: {question.objective}</p>
        {answer && !submitted && <p className="check-repeat">Percobaan jawaban ke-{answer.submissions + 1}. Jawaban pertama tetap tercatat untuk ringkasan putaran ini.</p>}
        <div className={`check-layout ${image ? 'has-image' : ''}`}>
          {image && <figure className="check-figure"><div className="check-image"><img src={image.src} srcSet={image.smallSrc ? `${image.smallSrc} 480w, ${image.src} ${image.width}w` : undefined} sizes="(max-width: 760px) 90vw, 480px" width={image.width} height={image.height} alt={image.alt} />
            {submitted && question.annotation && <div className="check-annotation" aria-hidden="true" style={{ left: `${question.annotation.rectangle.x * 100}%`, top: `${question.annotation.rectangle.y * 100}%`, width: `${question.annotation.rectangle.width * 100}%`, height: `${question.annotation.rectangle.height * 100}%` }} />}
          </div>{submitted && question.annotation && <figcaption><span className="visual-caption">Contoh pengamatan: {question.annotation.label}.</span></figcaption>}</figure>}
          <div><form onSubmit={event => { event.preventDefault(); dispatch({ type: 'submit' }) }}>
            <fieldset className="check-options" disabled={submitted}><legend>{question.prompt}</legend>
              {question.options.map(option => <label key={option.id}><input type="radio" name={question.id} value={option.id} checked={state.choice === option.id} onChange={() => dispatch({ type: 'choose', value: option.id })} /><span>{option.label}</span></label>)}
            </fieldset>
            {!submitted && <button type="submit" className="button primary" disabled={!state.choice}>Periksa Jawaban</button>}
          </form>
          {submitted && <div className="check-feedback">
            <h3 ref={heading} tabIndex={-1}>{isCheckCorrect(question, state.choice) ? 'Jawaban tepat' : 'Belum tepat'}</h3>
            <p><strong>Jawaban yang didukung:</strong> {question.options.find(option => option.id === question.correctOptionId)?.label}</p>
            <p>{question.explanation}</p>
            <Link className="text-link" to={`/materi/${chapterId}#${question.sectionId}`}>Baca kembali: {section?.heading}</Link>

            <div className="actions"><button type="button" className="button primary" onClick={() => dispatch({ type: 'next' })}>{state.index === questions.length - 1 ? 'Lihat ringkasan' : 'Pertanyaan berikutnya'}</button><button type="button" className="button secondary" onClick={() => dispatch({ type: 'retry' })}>Coba ulang pertanyaan</button></div>
          </div>}
          </div>
        </div>
      </>}
  </section>
}
