import { Link } from 'react-router-dom'
import { CaseThumbnail } from '../../components/Visuals'
import { useGame } from './gameContext'
import { inspectGame } from './gameStorage'
import { gameExercise } from './game'
import { sessionCases } from './case'
import { useLearning } from './learningContext'
import { inspectRecord } from './persistence'

export function ResumePanel() {
  const store = useLearning()
  const game = useGame()
  const run = inspectGame(game.data.active).record
  if (run && (run.phase === 'playing' || run.phase === 'feedback')) return <section className="resume-visual" aria-labelledby="resume-heading"><CaseThumbnail exercise={gameExercise(run)} /><div><span className="eyebrow">{game.issue || game.conflict ? 'Permainan di memori tab ini' : 'Tersimpan di perangkat ini'}</span><h2 id="resume-heading">Permainanmu belum selesai</h2><p>Jawaban benar beruntun: {run.streak}. {run.phase === 'feedback' ? 'Jawaban sudah dikirim; tekan Lanjut setelah meninjau.' : 'Lanjutkan tantangan dan draf yang tersimpan.'}</p><Link className="button primary" to="/penyelidikan">Lanjutkan Permainan</Link></div></section>
  const active = inspectRecord(store.data.active).record
  if (!active || active.phase !== 'case') return null
  return <section className="resume-visual" aria-labelledby="resume-heading"><CaseThumbnail exercise={sessionCases[active.index]} /><div><span className="eyebrow">{store.issue || store.conflict ? 'Sesi di memori tab ini' : 'Tersimpan di perangkat ini'}</span><h2 id="resume-heading">Rekaman sesi lama</h2><p>Sesi tetap dua kasus belum selesai. Jawaban lama tetap dapat ditinjau; sesi ini tidak diubah menjadi permainan acak.</p><Link className="button secondary" to={`/progres/${active.id}`}>Tinjau sesi lama</Link></div></section>
}
