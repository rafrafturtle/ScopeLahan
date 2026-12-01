import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sessionCases } from './case'
import type { PracticeCase } from './case'
import { CaseImage } from './CaseImage'
import { ExerciseFeedback } from './ExerciseFeedback'
import { ExerciseSteps } from './ExerciseSteps'
import { CaseThumbnail } from '../../components/Visuals'
import { recommendedMaterials, summarizeAttempts } from './session'
import type { SavedAttempt } from './session'
import './practice.css'

export function SavedReview({ exercise, attempt }: { exercise: PracticeCase; attempt: SavedAttempt }) {
  const [imageAttempt, setImageAttempt] = useState(0)
  return <><header className="page-intro practice-intro"><h1 tabIndex={-1}>Pembahasan: {exercise.title}</h1><p>Bandingkan jawaban yang kamu kirim dengan acuan. Hasil ini tetap sama dengan saat menjawab.</p></header>
    <ExerciseSteps phase="submitted" />
    <div className="exercise-layout"><CaseImage exercise={exercise} selection={attempt.selection} submitted attempt={imageAttempt}
      onChange={() => {}} onImageStatus={() => {}} onReload={() => setImageAttempt(value => value + 1)} />
      <aside className="exercise-panel"><ExerciseFeedback exercise={exercise} attempt={attempt} /></aside></div></>
}

export function SessionSummary({ attempts, onReview, children, cases = sessionCases }: { attempts: readonly SavedAttempt[]; onReview: (index: number) => void; children?: React.ReactNode; cases?: readonly PracticeCase[] }) {
  const counts = summarizeAttempts(attempts)
  const recommendations = recommendedMaterials(attempts)
  return <section className="session-summary">
    <header className="page-intro"><h1 tabIndex={-1}>Ringkasan sesi</h1><p>Berikut hitungan dari jawaban yang kamu kirim. Tidak ada nilai gabungan, peringkat, atau sertifikat kelulusan.</p></header>
    <dl className="summary-counts"><div><dt>Kasus selesai</dt><dd>{counts.completed}</dd></div><div><dt>Lokasi tepat</dt><dd>{counts.locations}</dd></div><div><dt>Klasifikasi tepat</dt><dd>{counts.classifications}</dd></div><div><dt>Keduanya tepat</dt><dd>{counts.both}</dd></div></dl>
    <h2>Hasil per kasus</h2><ol className="session-results">{attempts.map((attempt, index) => {
      const exercise = cases.find(item => item.id === attempt.caseId)!
      return <li key={attempt.caseId}><CaseThumbnail exercise={exercise} /><div className="case-result-text"><h3>{exercise.title}</h3><p>Lokasi: {attempt.result.locationCorrect ? 'tepat' : 'belum tepat'} · Klasifikasi: {attempt.result.classificationCorrect ? 'tepat' : 'belum tepat'}</p><p>Tumpang tindih area: {Math.round(attempt.result.iou * 100)}%</p></div><button type="button" className="button secondary" onClick={() => onReview(index)}>Lihat pembahasan<span className="sr-only"> {exercise.title}</span></button></li>
    })}</ol>
    <section className="summary-materials"><h2>{recommendations.length ? 'Materi untuk ditinjau kembali' : 'Lanjutkan pengamatanmu'}</h2>
      {!attempts.length ? <p>Belum ada jawaban yang dikirim pada sesi ini.</p> : recommendations.length ? <ul>{recommendations.map(item => <li key={item.to}><Link className="text-link" to={item.to}>{item.label}</Link></li>)}</ul> : <p>Jawaban sesi ini sesuai acuan. Sesi ini belum cukup untuk menyimpulkan penguasaan; kamu tetap dapat meninjau materi dan pembahasannya.</p>}
    </section>
    <p className="session-memory">Tidak ada petunjuk lokasi yang dibuka di dalam sesi ini. Paparan materi di luar sesi tidak dilacak. Hitungan ini bukan ukuran peningkatan kemampuan.</p>
    {children}
  </section>
}
