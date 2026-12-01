import { useEffect } from 'react'
import { ArrowRight, BookOpen, ScanEye, Scan, MessageSquareText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TeachingExample } from '../features/materials/TeachingExample'
import { LandscapeExplorer } from '../components/Visuals'

export function LandingPage() {
  useEffect(() => { document.title = 'ScopeLahan — Belajar membaca lahan basah' }, [])
  return <div className="landing-page">
    <a className="skip-link" href="#konten">Lewati ke konten utama</a>
    <header className="landing-header"><div className="landing-header-inner"><Link className="brand" to="/" aria-label="ScopeLahan, halaman pengantar"><img src="/brand.svg" width="36" height="36" alt="" /><span>ScopeLahan</span></Link><nav aria-label="Navigasi pengantar"><a href="#cara-belajar">Cara belajar</a><a href="#kenali-bentang">Kenali bentang</a><Link to="/tentang">Tentang</Link></nav><Link className="button primary" to="/beranda">Masuk ke ScopeLahan <ArrowRight size={18} aria-hidden="true" /></Link></div></header>
    <main id="konten" tabIndex={-1} className="landing-content">
      <section className="landing-hero"><div className="landing-intro"><span className="eyebrow">Belajar dari pengamatan</span><h1 tabIndex={-1}>Temukan petunjuk lahan basah dari citra satelit.</h1><p>Ikuti alurnya. Periksa pola petaknya. Latih cara mengenali objek melalui bukti visual dan konteks sumber.</p><Link className="button primary" to="/beranda">Masuk ke ScopeLahan <ArrowRight size={18} aria-hidden="true" /></Link><p className="entry-note">Langsung masuk ke ruang belajar, tanpa akun.</p></div><TeachingExample compact /></section>
      <section className="landing-sequence" aria-labelledby="cara-belajar"><div><span className="eyebrow">Satu langkah setiap kali</span><h2 id="cara-belajar" tabIndex={-1}>Dari mengenal konsep hingga meninjau jawaban.</h2></div><ol>{[
        { title: 'Pelajari', text: 'Pahami citra dan ragam lahan basah.', icon: BookOpen },
        { title: 'Amati', text: 'Gabungkan bentuk, pola, dan keterhubungan.', icon: ScanEye },
        { title: 'Tandai', text: 'Bingkai objek dan pilih jenisnya.', icon: Scan },
        { title: 'Tinjau', text: 'Bandingkan lokasi dan klasifikasi secara terpisah.', icon: MessageSquareText },
      ].map(({ title, text, icon: Icon }, index) => <li key={title}><span className="sequence-number">0{index + 1}</span><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section className="landing-landscapes" aria-labelledby="kenali-bentang"><span className="eyebrow">Lihat lebih dekat</span><h2 id="kenali-bentang" tabIndex={-1}>Bentang berbeda, petunjuk berbeda.</h2><p>Mulai dari foto untuk mengenal konteks. Lalu pelajari apa yang berubah saat kamu mengamatinya dari atas.</p><LandscapeExplorer /></section>
      <section className="landing-entry"><div><h2>Mulai dari satu pengamatan.</h2><p>Pelajari materi, lalu coba permainan dengan kasus acak. Jawaban benar melanjutkan permainan; kesalahan pertama mengakhirinya.</p></div><Link className="button primary" to="/penyelidikan">Mulai Penyelidikan <ArrowRight size={18} aria-hidden="true" /></Link></section>
    </main>
    <footer className="landing-footer"><span>ScopeLahan · Pembelajaran identifikasi lahan basah</span><Link to="/kredit">Kredit & Referensi</Link></footer>
  </div>
}
