import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mahakamCase } from '../investigation/case'
import { mahakamWalkthrough } from './content'
import '../investigation/practice.css'

export function TeachingExample({ compact = false }: { compact?: boolean }) {
  const [clue, setClue] = useState<0 | 1 | 2>(0)
  const Heading = compact ? 'h2' : 'h3'
  const reference = clue === 1 ? mahakamCase.target : { x: 205 / 660, y: 205 / 480, width: 65 / 660, height: 65 / 480 }
  const detail = clue === 1 ? mahakamWalkthrough.channel : mahakamWalkthrough.ponds
  return <section className="teaching-example" aria-labelledby="teaching-heading">
    <Heading id="teaching-heading">{compact ? 'Coba temukan petunjuknya' : 'Dari skema ke citra nyata'}</Heading>
    {!compact && <p>Bandingkan alur yang menyambung dengan petak yang tertutup. Mulai dari bentuk dan sambungannya, lalu periksa konteks sumber.</p>}
    <figure><div className="teaching-image"><img src={mahakamCase.image.path} width={660} height={480} alt="Potongan citra Landsat Mahakam untuk contoh pengamatan bentuk dan pola." />
      {clue !== 0 && <div className="teaching-annotation" style={{ left: `${reference.x * 100}%`, top: `${reference.y * 100}%`, width: `${reference.width * 100}%`, height: `${reference.height * 100}%` }} aria-hidden="true"><span>{clue === 1 ? 'Alur terhubung' : 'Pola petak tertutup'}</span></div>}
    </div></figure>
    <div className="teaching-controls"><button type="button" className="button secondary" aria-expanded={clue !== 0} aria-controls="teaching-clue" onClick={() => setClue(clue === 0 ? 1 : 0)}>{clue === 0 ? 'Tampilkan petunjuk' : 'Sembunyikan petunjuk'}</button>
      {clue !== 0 && <button type="button" className="button secondary" onClick={() => setClue(clue === 1 ? 2 : 1)}>{clue === 1 ? 'Lihat pola petak' : 'Lihat alur terhubung'}</button>}</div>
    <div id="teaching-clue">{clue !== 0 && (compact
      ? <p role="status"><strong>Anotasi pembelajaran: {detail.title.toLowerCase()}.</strong> {detail.observation}</p>
      : <section className="teaching-detail" aria-label={`Pembacaan contoh: ${detail.title}`}><h4>{detail.title}</h4><ol>
          <li><strong>Amati yang terlihat.</strong><p>{detail.observation}</p></li>
          <li><strong>Susun dugaan.</strong><p>{detail.inference}</p></li>
          <li><strong>Periksa dukungan sumber.</strong><p>{detail.source}</p></li>
          <li><strong>Pahami kotaknya.</strong><p>{detail.frame}</p></li>
        </ol></section>)}</div>
    <p className="teaching-note">Penanda ini contoh pengamatan, bukan batas ekologis persis. Contoh dapat muncul lagi dalam permainan.</p>
    {!compact && <Link className="button primary" to="/penyelidikan">Mulai Penyelidikan</Link>}
  </section>
}
