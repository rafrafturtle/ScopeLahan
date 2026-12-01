import { useEffect, useRef } from 'react'
import { CheckCircle2, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PracticeCase } from './case'
import { caseThreshold } from './scoring'
import type { SavedAttempt } from './session'

export function ExerciseFeedback({ exercise, attempt, focusOnMount = true }: { exercise: PracticeCase; attempt: SavedAttempt; focusOnMount?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const result = attempt.result
  useEffect(() => {
    if (focusOnMount) {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [focusOnMount])
  const title = result.fullyCorrect ? 'Lokasi dan klasifikasi tepat.' : result.locationCorrect ? 'Lokasi tepat; tinjau klasifikasinya.'
    : result.classificationCorrect ? 'Klasifikasi tepat; perbaiki lokasinya.' : 'Tinjau lokasi dan klasifikasinya.'
  return <section className="exercise-feedback" aria-labelledby="feedback-heading">
    <h2 id="feedback-heading" ref={heading} tabIndex={-1}>{title}</h2>
    <dl className="feedback-components">
      <div><dt>Lokasi</dt><dd>{result.locationCorrect ? <CheckCircle2 size={18} aria-hidden="true" /> : <Info size={18} aria-hidden="true" />}{result.locationCorrect ? 'Tepat' : 'Belum tepat'}</dd></div>
      <div><dt>Klasifikasi</dt><dd>{result.classificationCorrect ? <CheckCircle2 size={18} aria-hidden="true" /> : <Info size={18} aria-hidden="true" />}{result.classificationCorrect ? 'Tepat' : 'Belum tepat'}</dd></div>
    </dl>
    <p className="overlap-result">Tumpang tindih area <strong>{exercise.locationAssessment ? (result.iou * 100).toFixed(1).replace('.', ',') : Math.round(result.iou * 100)}%</strong></p>
    <p className="answer-review">Pilihanmu: <strong>{exercise.options.find(option => option.id === attempt.choice)?.label}</strong></p>
    <p>Acuan: <strong>{exercise.options.find(option => option.id === exercise.correctOptionId)?.label}</strong></p>
    <h3>Mengapa demikian?</h3><p>{exercise.explanation}</p>
    <h3>Amati berikutnya</h3><p>{exercise.nextObservation}</p>
    <section className="feedback-assessment" aria-labelledby="feedback-assessment-heading"><h3 id="feedback-assessment-heading">Cara penilaian</h3><p>Lokasi memakai perbandingan luas irisan dan gabungan dua kotak (IoU), dengan ambang foto ini {(caseThreshold(exercise) * 100).toFixed(1).replace('.', ',')}%. Angka tampilan dibulatkan; keputusan memakai nilai penuh. Lokasi dan klasifikasi dinilai terpisah, dan keduanya harus tepat agar seluruh jawaban sesuai acuan.</p>
      {exercise.locationAssessment && <p>Ambang disesuaikan dengan ukuran kotak acuan. Patokan awalnya contoh pergeseran {exercise.locationAssessment.displacementPx} piksel pada lebar citra {exercise.locationAssessment.referenceImageWidth} piksel. {exercise.locationAssessment.policy === 'reference-box-variants-v2' && <> Ukuran juga diperiksa dengan contoh kotak berpusat sama, lebar dan tinggi 20% lebih kecil atau 20% lebih besar. Jika melewati tepi, kotak digeser kembali ke dalam citra. Contoh ukuran dan pergeseran diuji terpisah; gabungan keduanya belum tentu lolos.</>} Nilai ambang tetap saat layar diperbesar atau diperkecil; ini belum dikalibrasi melalui uji pengguna.</p>}
      <p>Kotak dapat menyertakan daratan sekitar. Kotak bukan batas ekologis persis, dan persentase overlap bukan keyakinan klasifikasi. Ambang ini merupakan aturan latihan awal, belum divalidasi untuk semua bentuk objek.</p></section>
    <Link className="text-link" to="/materi/membaca-petunjuk-pada-citra">Tinjau materi petunjuk visual</Link>
  </section>
}
