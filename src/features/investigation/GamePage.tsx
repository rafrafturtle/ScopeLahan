import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ConfirmAction } from '../../components/ConfirmAction'
import { CaseExercise } from './CaseExercise'
import { gameExercise, restoreGameExercise } from './game'
import { inspectGame } from './gameStorage'
import { playableCases } from './caseRegistry'
import { useGame } from './gameContext'
import { recordId } from './persistence'

export function GamePage() {
  const store = useGame()
  const active = inspectGame(store.data.active)
  const latest = inspectGame(store.data.completed[0]).record
  const run = active.record ?? (latest?.phase === 'over' || latest?.phase === 'abandoned' ? latest : null)
  const terminal = run?.phase === 'over' || run?.phase === 'abandoned'
  useEffect(() => {
    if (document.querySelector('.outcome-dialog[open]')) return
    const heading = document.querySelector('h1')
    document.title = `${heading?.textContent ?? 'Penyelidikan'} | ScopeLahan`
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [run?.id, run?.cycle, run?.cursor, terminal])
  const rules = <section className="evaluation-note" aria-labelledby="game-rules-heading"><h2 id="game-rules-heading">Cara bermain</h2><p>Bingkai objek sesuai petunjuk, pilih jenisnya, lalu kirim. Lokasi memakai ambang IoU khusus setiap foto yang ditampilkan di panel jawaban; klasifikasi harus sesuai acuan. Keputusan memakai nilai penuh, bukan persentase yang dibulatkan. Keduanya wajib tepat. Jawaban benar dikunci sampai kamu memilih Lanjutkan. Kesalahan pertama mengakhiri permainan.</p><p>Permainan baru menyediakan {playableCases.length} kasus. Foto yang sama baru dapat muncul setelah sedikitnya tiga foto berbeda, termasuk saat berganti putaran. Potongan dari citra sumber yang sama dihitung sebagai satu foto. Permainan lama tetap memakai urutan tersimpannya. Jika tersedia kurang dari empat foto berbeda, jeda tiga foto belum dapat diterapkan. Kasus tetap diacak tanpa pengulangan dalam satu putaran. Jika hanya satu kasus layak, kasus itu akan berulang. Kasus berulang bukan lokasi baru atau bukti penguasaan.</p><p>Gangguan citra atau penyimpanan bukan kesalahan jawaban. Tidak ada timer atau nilai gabungan.</p></section>
  if (store.data.active !== null && !active.record) return <section className="page-intro"><h1 tabIndex={-1}>Permainan tersimpan tidak tersedia</h1><p>{active.issue} Rekaman tetap dipertahankan sampai kamu memilih menghapusnya.</p><ConfirmAction label="Hapus permainan aktif yang tidak tersedia" description="Hanya rekaman permainan aktif yang tidak sesuai akan dihapus. Riwayat dan sesi lama tetap ada." confirmLabel="Hapus rekaman aktif" onConfirm={store.discardActive} disabled={store.conflict} /><Link className="text-link" to="/progres">Lihat riwayat</Link></section>
  if (!playableCases.length && !active.record) return <section className="page-intro"><h1 tabIndex={-1}>Penyelidikan belum tersedia</h1><p>Belum ada kasus yang layak dimainkan. Rekaman sebelumnya tetap dapat ditinjau.</p><div className="actions"><Link className="button primary" to="/materi">Pelajari Materi</Link><Link className="button secondary" to="/progres">Riwayat Belajar</Link></div></section>
  if (!run) return <section className="session-intro"><header className="page-intro"><h1 tabIndex={-1}>Penyelidikan lahan basah</h1><p>Amati citra, tandai satu objek, lalu pilih jenisnya. Permainan berlanjut selama lokasi dan klasifikasi tepat.</p></header><p>{playableCases.length ? `${playableCases.length} kasus tersedia dalam putaran acak. Kesalahan pertama mengakhiri penyelidikan.` : 'Belum ada kasus yang layak dimainkan. Pelajari materi sambil menunggu pemeriksaan kasus.'}</p><div className="actions"><button type="button" className="button primary" onClick={store.start} disabled={!playableCases.length}>Mulai Penyelidikan</button><Link className="button secondary" to="/materi">Pelajari Materi</Link></div>{rules}<p className="session-memory">Permainan dan draf disimpan di browser ini bila tersedia. Hitungan jawaban bukan ukuran penguasaan.</p></section>
  const olderPool = !terminal && (run.pool.length !== playableCases.length || playableCases.some(item => !run.pool.some(ref => ref.id === item.id && ref.revision === item.revision)))
  const challenge = run.attempted + +(run.current.phase === 'draft')
  const counts = <dl className="game-status"><div><dt>Jawaban benar beruntun</dt><dd>{run.streak}</dd></div><div><dt>{terminal ? 'Tantangan dijawab' : 'Tantangan saat ini'}</dt><dd>{terminal ? run.attempted : challenge}</dd></div></dl>
  if (run.phase === 'abandoned') return <section className="page-intro"><h1 tabIndex={-1}>Permainan dihentikan</h1><p>Kamu menghentikan permainan secara sengaja. Ini bukan kesalahan jawaban.</p>{counts}<div className="actions"><button type="button" className="button primary" onClick={store.start} disabled={!playableCases.length}>Main Lagi</button><Link className="button secondary" to={`/progres/permainan/${run.id}`}>Tinjau rekaman</Link></div></section>
  const photoUpdate = olderPool && <aside className="evaluation-note" aria-label="Foto baru tersedia"><p><strong>Foto baru tersedia.</strong> Permainan tersimpan ini masih memakai daftar foto lama. Mulai permainan baru untuk memakai daftar terbaru dan jeda tiga foto berbeda.</p><ConfirmAction label="Gunakan foto terbaru" description="Permainan saat ini akan dicatat sebagai dihentikan. Jawaban dan riwayatnya tetap disimpan. Permainan baru dimulai dari nol dengan daftar foto terbaru." confirmLabel="Mulai dengan foto terbaru" onConfirm={() => { store.act(run.id, { type: 'abandon' }); store.start() }} disabled={store.conflict} /></aside>
  return <>{run.phase === 'over'  && <><header className="page-intro"><h1 tabIndex={-1}>Penyelidikan selesai</h1><p>Tinjau jawaban pada tantangan {run.attempted}, atau mulai permainan baru.</p></header>{counts}</>}
    <CaseExercise key={`${run.id}-${run.cycle}-${run.cursor}`} exercise={gameExercise(run)} initialState={restoreGameExercise(run)}
      game={{ onRestart: store.start, ended: run.phase === 'over', streak: run.streak }} onStateChange={state => store.act(run.id, { type: 'exercise', challenge, state })}
      onAdvance={run.phase === 'over' ? undefined : () => store.act(run.id, { type: 'next', challenge })}>{photoUpdate}{run.phase !== 'over' && counts}</CaseExercise>
    {run.phase === 'over' ? <Link className="button secondary" to={`/progres/permainan/${run.id}`}>Tinjau permainan ini</Link>
      : <ConfirmAction label="Hentikan permainan" description="Permainan aktif akan diakhiri dengan status dihentikan, bukan jawaban salah. Jawaban yang sudah dikirim tetap disimpan sesuai batas riwayat." confirmLabel="Hentikan permainan" onConfirm={() => store.act(run.id, { type: 'abandon' })} disabled={store.conflict} />}
    {rules}<p className="session-memory">{store.issue || store.conflict ? 'Perubahan di tab ini mungkin hanya tersimpan di memori.' : 'Permainan disimpan di browser ini.'} <Link to="/progres">Riwayat Belajar</Link></p>
    {recordId(store.data.active) !== run.id && !terminal && <p role="status">Rekaman aktif berubah; muat ulang halaman sebelum melanjutkan.</p>}
  </>
}
