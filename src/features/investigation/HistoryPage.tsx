import { Link, useNavigate, useParams } from 'react-router-dom'
import { ConfirmAction } from '../../components/ConfirmAction'
import { sessionCases } from './case'
import { useLearning } from './learningContext'
import { inspectRecord, recordId, restoreExercise } from './persistence'
import { saveSubmittedAttempt, summarizeAttempts } from './session'
import { SavedReview, SessionSummary } from './SessionViews'
import { CaseThumbnail } from '../../components/Visuals'
import { GameHistory } from './GameHistory'
import { useGame } from './gameContext'

function focusHeading() {
  const heading = document.querySelector('h1')
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
}
const dateLabel = (date: string) => new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))

export function HistoryPage() {
  const store = useLearning()
  const game = useGame()
  const active = inspectRecord(store.data.active)
  const entries = store.data.completed.map((value, index) => ({ ...inspectRecord(value), id: recordId(value), index }))
    .sort((a, b) => (b.record?.completedAt ?? '').localeCompare(a.record?.completedAt ?? ''))
  return <section className="history-page">
    <header className="page-intro"><span className="eyebrow">{store.issue || store.conflict || game.issue || game.conflict ? 'Sebagian rekaman mungkin hanya di memori tab ini' : 'Tersimpan di perangkat ini'}</span><h1 tabIndex={-1}>Riwayat Belajar</h1><p>Lihat rekor jawaban beruntun dan permainan terbaru yang tersimpan di browser ini.</p></header>
    <GameHistory />
    <section className="legacy-history" aria-labelledby="legacy-history-heading"><h2 id="legacy-history-heading">Arsip sesi tetap dua kasus</h2>
    {store.data.active !== null && <section className="recovery-panel"><h3>Sesi tetap lama yang belum selesai</h3><p>{active.record ? 'Rekaman tetap tersimpan sebagai sesi lama. Permainan baru tidak mengubah urutan atau hasilnya.' : active.issue}</p>{active.record && <Link className="text-link" to={`/progres/${active.record.id}`}>Tinjau jawaban sesi lama</Link>}<ConfirmAction label="Buang sesi aktif lama" description="Hanya sesi tetap lama yang belum selesai beserta drafnya akan dihapus. Riwayat selesai dan permainan acak tetap ada." confirmLabel="Buang sesi aktif lama" onConfirm={store.discardActive} disabled={store.conflict} /></section>}
    <h3>Sesi selesai</h3>
    {entries.length === 0 ? <p>{store.issue ? 'Rekaman sesi lama mungkin tidak terbaca. Periksa status penyimpanan.' : 'Belum ada sesi lama selesai yang tersimpan.'}</p>
      : <ol className="history-list">{entries.map(({ record, issue, id, index }) => {
        const complete = record?.phase === 'summary' ? record : null
        const counts = complete ? summarizeAttempts(complete.attempts) : null
        return <li key={`${id}-${index}`}><article className={complete ? 'history-entry' : ''}>{complete && <CaseThumbnail exercise={sessionCases[0]} />}<div><h3>{complete ? <time dateTime={complete.completedAt!}>{dateLabel(complete.completedAt!)}</time> : 'Rekaman tidak tersedia'}</h3>
          {counts ? <p>Kasus selesai: {counts.completed} · Lokasi tepat: {counts.locations} · Klasifikasi tepat: {counts.classifications} · Keduanya tepat: {counts.both}</p> : <p>{issue ?? 'Rekaman ini bukan sesi selesai yang valid.'}</p>}
          <div className="actions">{complete && id && <Link className="button primary" to={`/progres/${id}`}>Tinjau hasil</Link>}
            <ConfirmAction label="Hapus sesi ini" description={`Hanya rekaman sesi ${complete ? dateLabel(complete.completedAt!) : id ?? 'yang tidak valid ini'} beserta semua jawabannya akan dihapus dari browser ini.`} confirmLabel="Hapus sesi ini" onConfirm={() => { if (store.deleteCompleted(index)) focusHeading() }} disabled={store.conflict} /></div>
        </div></article></li>
      })}</ol>}
    <section className="storage-details storage-information" aria-labelledby="legacy-storage-heading"><h3 id="legacy-storage-heading">Tentang penyimpanan sesi lama</h3><p className="session-memory">Arsip menyimpan maksimal 20 sesi selesai dan satu sesi aktif. Arsip tidak dikonversi atau dinilai ulang sebagai permainan acak. Data browser bukan cadangan permanen.</p></section>
    <ConfirmAction label="Hapus semua rekaman sesi lama" description="Hanya sesi tetap lama, draf, dan jawabannya dihapus. Permainan acak dan data lain tetap ada." confirmLabel="Hapus rekaman sesi lama" onConfirm={() => { if (store.clear()) focusHeading() }} disabled={store.conflict} />
    </section>
  </section>
}

export function HistoryReviewPage() {
  const { id, caseId } = useParams()
  const navigate = useNavigate()
  const store = useLearning()
  const raw = recordId(store.data.active) === id ? store.data.active : store.data.completed.find(item => recordId(item) === id)
  const { record, issue } = inspectRecord(raw)
  const valid = record
  const submittedCurrent = valid?.phase === 'case' && valid.current?.phase === 'submitted' ? saveSubmittedAttempt(sessionCases[valid.index], restoreExercise(valid)) : null
  const attempts = valid ? [...valid.attempts, ...(submittedCurrent ? [submittedCurrent] : [])] : []
  const index = attempts.findIndex(item => item.caseId === caseId)
  if (!valid || (caseId && index < 0)) return <section className="page-intro"><h1 tabIndex={-1}>Rekaman tidak tersedia</h1><p>{raw ? issue ?? 'Kasus atau state rekaman ini tidak sesuai.' : 'Sesi ini tidak ditemukan atau telah dihapus dari browser ini.'}</p><Link className="button secondary" to="/progres">Kembali ke Riwayat Belajar</Link></section>
  return <><Link className="button secondary review-back" to="/progres">Kembali ke Riwayat Belajar</Link>
    <p className="session-memory">Arsip sesi tetap dua kasus · {valid.completedAt ? `Selesai ${dateLabel(valid.completedAt)}.` : 'Sesi belum selesai; hanya jawaban yang sudah dikirim dapat ditinjau. Draf tidak dilanjutkan sebagai permainan acak.'} Hasil asli tetap dipertahankan.</p>
    {caseId ? <><Link className="text-link review-back" to={`/progres/${valid.id}`}>Kembali ke ringkasan</Link><SavedReview key={`${valid.id}-${caseId}`} exercise={sessionCases[index]} attempt={attempts[index]} /></>
      : <SessionSummary attempts={attempts} onReview={position => navigate(`/progres/${valid.id}/kasus/${attempts[position].caseId}`)} />}
  </>
}
