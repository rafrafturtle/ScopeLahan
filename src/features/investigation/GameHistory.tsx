import { Link, useParams } from 'react-router-dom'
import { ConfirmAction } from '../../components/ConfirmAction'
import { useGame } from './gameContext'
import { inspectGame } from './gameStorage'
import { summarizeGameHistory } from './historySummary'
import type { HistoryEntry } from './historySummary'
import { recordId } from './persistence'
import { resolveCase } from './caseRegistry'
import { SavedReview } from './SessionViews'

const dateLabel = (value: string) => new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
function HistoryRow({ entry, onDelete, disabled }: { entry: HistoryEntry; onDelete: () => boolean; disabled: boolean }) {
  const { record, issue, id } = entry
  return <li className="history-log-row"><article>
    <div className="history-log-detail"><h3>{record ? <time dateTime={record.finishedAt!}>{dateLabel(record.finishedAt!)}</time> : 'Rekaman permainan tidak tersedia'}</h3>
      {record ? <><p className="history-log-status">{record.phase === 'over' ? 'Selesai karena jawaban salah' : 'Dihentikan oleh pemain'}</p><p>{record.streak} jawaban benar beruntun · {record.attempted} tantangan dijawab</p></>
        : <p>{issue ?? 'Rekaman ini bukan permainan selesai yang valid.'}</p>}</div>
    <div className="history-log-actions">{record && id && <Link className="button secondary" to={`/progres/permainan/${id}`}>Tinjau permainan</Link>}
      <ConfirmAction label="Hapus rekaman permainan ini" description="Hanya permainan ini dan rincian jawabannya akan dihapus. Sesi lama dan rekaman lain tetap ada." confirmLabel="Hapus permainan ini" onConfirm={onDelete} disabled={disabled} /></div>
  </article></li>
}
export function GameHistory() {
  const store = useGame()
  const { best, recent, older, unavailable } = summarizeGameHistory(store.data)
  return <section className="game-history" aria-label="Log permainan acak">
    <section className="history-score" aria-labelledby="history-score-heading"><div className="history-score-copy"><span className="eyebrow">Catatan permainan</span><h2 id="history-score-heading">Rekor beruntun</h2><p>{best ? `Dari permainan ${dateLabel(best.record.finishedAt!)}.` : 'Belum ada permainan selesai yang dapat dihitung.'}</p></div><div className="history-score-value"><strong>{best ? best.record.streak : '—'}</strong><span>jawaban benar beruntun</span></div></section>
    <section className="history-log" aria-labelledby="history-log-heading"><div className="section-heading"><h2 id="history-log-heading">Lima permainan terakhir</h2><p>Urut dari waktu selesai. Rekor ini hanya catatan jawaban, bukan ukuran penguasaan.</p></div>
      {recent.length ? <ol className="history-list">{recent.map(entry => <HistoryRow key={`${entry.id}-${entry.index}`} entry={entry} onDelete={() => store.deleteCompleted(entry.index)} disabled={store.conflict} />)}</ol>
        : <p>{store.issue || store.conflict ? 'Rekaman permainan mungkin belum terbaca. Periksa status penyimpanan di atas.' : 'Belum ada permainan selesai yang tersimpan.'}</p>}</section>
    {(older.length > 0 || unavailable.length > 0) && <section className="storage-details" aria-labelledby="other-games-heading"><h2 id="other-games-heading">Rekaman lainnya</h2>
      {older.length > 0 && <><p>Permainan lebih lama tetap dapat ditinjau.</p><ol className="history-list">{older.map(entry => <HistoryRow key={`${entry.id}-${entry.index}`} entry={entry} onDelete={() => store.deleteCompleted(entry.index)} disabled={store.conflict} />)}</ol></>}
      {unavailable.length > 0 && <><p>Rekaman yang tidak sesuai tetap disimpan sampai kamu menghapusnya.</p><ol className="history-list">{unavailable.map(entry => <HistoryRow key={`${entry.id}-${entry.index}`} entry={entry} onDelete={() => store.deleteCompleted(entry.index)} disabled={store.conflict} />)}</ol></>}</section>}
    <section className="storage-details storage-information" aria-labelledby="game-storage-heading"><h2 id="game-storage-heading">Tentang penyimpanan permainan</h2><p>Satu permainan aktif dan 20 permainan selesai/dihentikan terbaru. Maksimal 40 jawaban rinci per permainan; ringkasan tetap menghitung seluruh jawaban. Data hanya di browser ini. Rekaman sesi tetap dua kasus disimpan terpisah dan tidak dikonversi.</p>
      <ConfirmAction label="Hapus semua rekaman permainan acak" description="Permainan acak aktif dan semua riwayat permainan acak akan dihapus. Rekaman sesi lama dan data lain tidak disentuh." confirmLabel="Hapus rekaman permainan acak" onConfirm={store.clear} disabled={store.conflict} /></section>
  </section>
}

export function GameReviewPage() {
  const { id, challenge } = useParams()
  const store = useGame()
  const raw = recordId(store.data.active) === id ? store.data.active : store.data.completed.find(item => recordId(item) === id)
  const { record, issue } = inspectGame(raw)
  const attempt = record?.attempts.find(item => String(item.challenge) === challenge)
  if (!record || (challenge && !attempt)) return <section className="page-intro"><h1 tabIndex={-1}>Rekaman tidak tersedia</h1><p>{record ? 'Rincian tantangan ini tidak tersedia. Hanya 40 jawaban terakhir yang disimpan; jumlah kumulatif tetap ada pada ringkasan.' : issue ?? 'Permainan tidak ditemukan.'}</p><Link className="button secondary" to={record ? `/progres/permainan/${record.id}` : '/progres'}>Kembali ke riwayat</Link></section>
  if (attempt) return <><Link className="button secondary review-back" to={`/progres/permainan/${record.id}`}>Kembali ke ringkasan permainan</Link><p className="session-memory">Tantangan {attempt.challenge} · Permainan acak · Hasil asli yang tersimpan.</p><SavedReview key={`${record.id}-${attempt.challenge}`} exercise={resolveCase({ id: attempt.caseId, revision: attempt.revision })!} attempt={attempt} /></>
  return <section className="session-summary"><header className="page-intro"><h1 tabIndex={-1}>Rekam permainan</h1><p>{record.phase === 'over' ? 'Penyelidikan selesai karena jawaban salah.' : record.phase === 'abandoned' ? 'Dihentikan oleh pemain; bukan kesalahan jawaban.' : 'Permainan belum selesai.'}</p></header>
    <p>Jawaban benar beruntun: <strong>{record.streak}</strong> · Tantangan dijawab: <strong>{record.attempted}</strong>. Hitungan ini bukan ukuran penguasaan.</p>
    <p>{record.attempted > record.attempts.length ? `Rincian sebagian: tantangan ${record.attempts[0].challenge}–${record.attempted} dari ${record.attempted} jawaban. Jawaban sebelumnya tidak lagi disimpan.` : `${record.attempts.length} jawaban tersimpan; seluruh jawaban yang sudah dikirim pada permainan ini.`}</p>
    <ol className="session-results">{record.attempts.map(answer => <li key={answer.challenge}><div><h2>Tantangan {answer.challenge}: {resolveCase({ id: answer.caseId, revision: answer.revision })!.title}</h2><p>Lokasi: {answer.result.locationCorrect ? 'tepat' : 'belum tepat'} · Klasifikasi: {answer.result.classificationCorrect ? 'tepat' : 'belum tepat'}</p><Link className="button secondary" to={`/progres/permainan/${record.id}/tantangan/${answer.challenge}`}>Tinjau tantangan {answer.challenge}</Link></div></li>)}</ol>
    <div className="actions"><Link className="button secondary" to="/progres">Kembali ke Riwayat Belajar</Link></div>
  </section>
}
