import { ArrowRight, ArrowLeft, ArrowUpRight, BookOpen, ScanEye, Scan, Tags, MessageSquareText, Compass, Leaf, MoveUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { FieldSketch } from '../components/FieldSketch'
import { materials, sources } from '../features/materials/content'
import type { SourceId } from '../features/materials/content'

const steps = [
  { title: 'Pelajari', description: 'Bekali diri dengan dasar citra dan lahan basah.', icon: BookOpen },
  { title: 'Amati', description: 'Temukan bentuk, pola, dan petunjuk di sekitarnya.', icon: ScanEye },
  { title: 'Identifikasi', description: 'Tentukan lokasi dan dugaan jenis objek.', icon: Tags },
  { title: 'Evaluasi', description: 'Tinjau ketepatan dan pahami penjelasannya.', icon: MessageSquareText },
]

function MaterialList({ preview = false }: { preview?: boolean }) {
  return <div className="material-list">{materials.map(material => <Link key={material.slug} className="material-row" to={`/materi/${material.slug}`}><span className="material-number">{material.number}</span><div><span className="row-kicker">{preview ? 'CATATAN DASAR' : 'MATERI PEMBELAJARAN'}</span><h3>{material.title}</h3><p>{material.description}</p></div><ArrowUpRight className="row-arrow" size={23} aria-hidden="true" /></Link>)}</div>
}

export function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow"><span />RUANG BELAJAR & EKSPLORASI</p><h1 tabIndex={-1}>Setiap bentang<br />punya <em>cerita.</em></h1><p className="hero-description">Belajar mengenali lahan basah lewat citra satelit. Baca petunjuknya, hubungkan buktinya, lalu susun identifikasimu.</p><div className="actions"><Link className="button primary" to="/materi">Pelajari Materi <ArrowRight size={18} aria-hidden="true" /></Link><Link className="button secondary" to="/penyelidikan">Mulai Penyelidikan <ArrowUpRight size={17} aria-hidden="true" /></Link></div><p className="hero-footnote">Untuk mahasiswa yang ingin melihat lebih dari sekadar warna.</p></div>
      <div className="hero-visual"><FieldSketch /><div className="visual-note"><span aria-hidden="true">↳</span> Jangan buru-buru menebak. Mulai dengan mengamati.</div></div>
    </section>
    <section className="learning-path" aria-labelledby="path-heading"><div className="section-heading"><div><p className="eyebrow">CARA KITA BELAJAR</p><h2 id="path-heading">Dari petunjuk menjadi pemahaman.</h2></div><span className="section-aside">Satu langkah pada satu waktu.</span></div><ol className="steps">{steps.map(({ title, description, icon: Icon }, index) => <li key={title}><div className="step-top"><Icon size={23} strokeWidth={1.5} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <section className="home-materials" aria-labelledby="materials-heading"><div className="section-heading"><div><p className="eyebrow">BEKAL SEBELUM MENYELIDIKI</p><h2 id="materials-heading">Buka catatan pertamamu.</h2></div><Link className="text-link" to="/materi">Semua materi <ArrowRight size={17} aria-hidden="true" /></Link></div><MaterialList preview /></section>
    <aside className="field-reminder"><Leaf size={29} strokeWidth={1.4} aria-hidden="true" /><div><h2>Warna adalah petunjuk, bukan kesimpulan.</h2><p>Gabungkan bentuk, tekstur, pola, dan konteks. Identifikasi yang baik dimulai dari bukti yang saling mendukung.</p></div><Link to="/materi/membaca-petunjuk-pada-citra" aria-label="Baca materi petunjuk visual"><ArrowUpRight aria-hidden="true" /></Link></aside>
  </>
}

export function MaterialsPage() {
  return <><div className="page-intro"><p className="eyebrow">BUKU LAPANGAN / MATERI DASAR</p><h1 tabIndex={-1}>Bekal untuk<br /><em>melihat lebih jeli.</em></h1><p>Tiga catatan pengantar untuk mengenali citra satelit, memahami lahan basah, dan membaca petunjuk visual. Mulai berurutan atau buka topik yang ingin kamu pelajari.</p></div><MaterialList /><aside className="note"><BookOpen size={23} aria-hidden="true" /><div><h2>Pelajari tanpa terburu-buru.</h2><p>Setiap materi menyertakan pertanyaan refleksi dan rujukan. Belum ada pencatatan kemajuan belajar pada tahap ini.</p></div></aside><Link className="text-link" to="/penyelidikan">Kenali alur penyelidikan <ArrowRight size={18} aria-hidden="true" /></Link></>
}

function SourceLinks({ ids }: { ids: SourceId[] }) {
  return <ul className="source-links">{ids.map(id => <li key={id}><a href={sources[id].url} target="_blank" rel="noreferrer">{sources[id].publisher}: {sources[id].title}<ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a></li>)}</ul>
}

export function MaterialPage() {
  const { slug } = useParams()
  const index = materials.findIndex(material => material.slug === slug)
  const material = materials[index]
  if (!material) return <NotFoundPage />
  const next = materials[index + 1]
  return <article className="lesson"><Link className="back-link" to="/materi"><ArrowLeft size={16} aria-hidden="true" />Semua materi</Link><header className="page-intro"><p className="eyebrow">CATATAN {material.number} / MATERI DASAR</p><h1 tabIndex={-1}>{material.title}</h1><p>{material.description}</p></header><aside className="takeaway"><span>PEGANGAN UTAMA</span><p>{material.takeaway}</p></aside><div className="lesson-body">{material.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p>{section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}</section>)}{index === 2 && <FieldSketch compact />}<section className="reflection"><p className="eyebrow">BERHENTI SEJENAK & PIKIRKAN</p><h2>{material.reflection.question}</h2><details><summary>Baca penjelasan</summary><p>{material.reflection.answer}</p></details></section><section className="lesson-sources"><h2>Sumber catatan</h2><p>Ringkasan disusun dari sumber berikut. Status verifikasi tersedia di halaman tentang.</p><SourceLinks ids={material.sourceIds} /></section></div><div className="lesson-pagination"><Link className="back-link" to="/materi"><ArrowLeft size={16} aria-hidden="true" />Daftar materi</Link><Link className="button primary" to={next ? `/materi/${next.slug}` : '/penyelidikan'}>{next ? 'Materi berikutnya' : 'Kenali penyelidikan'}<ArrowRight size={17} aria-hidden="true" /></Link></div></article>
}

export function InvestigationPage() {
  const instructions = [
    { title: 'Amati citranya', body: 'Periksa seluruh gambar. Cari bentuk, rona, tekstur, pola, dan hubungan antarobjek sebelum memilih target.', icon: ScanEye },
    { title: 'Tandai dengan persegi panjang', body: 'Seret dari satu sudut ke sudut lainnya untuk mengelilingi objek. Area pilihan berbentuk persegi panjang.', icon: Scan },
    { title: 'Pilih klasifikasi objek', body: 'Pilih jenis objek yang paling didukung oleh petunjuk visual dan konteksnya.', icon: Tags },
    { title: 'Kirim dan pelajari penjelasan', body: 'Tinjau ketepatan lokasi dan klasifikasi secara terpisah, lalu baca alasan di balik hasilnya.', icon: MessageSquareText },
  ]
  return <><div className="page-intro"><p className="eyebrow">PENYELIDIKAN / PENGANTAR</p><h1 tabIndex={-1}>Dari pengamat<br />menjadi <em>penyelidik.</em></h1><p>Setelah mengenal petunjuk visual, kamu akan berlatih menandai objek pada citra dan menjelaskan dugaanmu. Inilah alur latihan yang sedang disiapkan.</p></div><div className="investigation-layout"><ol className="instruction-list">{instructions.map(({ title, body, icon: Icon }, index) => <li key={title}><span className="instruction-number">0{index + 1}</span><div><Icon size={21} aria-hidden="true" /><h2>{title}</h2><p>{body}</p></div></li>)}</ol><aside className="preparation"><Compass size={38} strokeWidth={1.2} aria-hidden="true" /><p className="eyebrow">CATATAN PENGEMBANGAN</p><h2>Kasus interaktif<br />sedang disiapkan.</h2><p>Citra, batas target, dan bukti klasifikasi perlu dikurasi terlebih dahulu. Belum ada kasus yang dapat dimainkan pada tahap ini.</p><Link className="button primary" to="/materi">Siapkan bekal materi <ArrowRight size={17} aria-hidden="true" /></Link></aside></div><section className="evaluation-note"><p className="eyebrow">CARA MEMBACA HASIL NANTINYA</p><h2>Lokasi dan jenis objek, dua hal berbeda.</h2><div className="evaluation-columns"><div><h3>Ketepatan lokasi</h3><p>Rencana awal memakai <abbr title="Intersection over Union">IoU</abbr>: luas irisan kotak pilihan dan kotak acuan dibagi luas gabungannya. Ambang awal ≥ 0,50 masih perlu diuji pada citra nyata.</p></div><div><h3>Ketepatan klasifikasi</h3><p>Jenis objek harus sesuai dengan acuan terverifikasi. Jawaban sepenuhnya benar memerlukan lokasi dan klasifikasi yang tepat. Bobot skor akhir belum ditentukan.</p></div></div><p className="small-print">Kotak pembatas dapat kurang mewakili objek memanjang atau melengkung. Ambang ini merupakan konvensi awal, bukan ukuran kebenaran ekologis.</p></section></>
}

export function AboutPage() {
  return <><div className="page-intro"><p className="eyebrow">TENTANG / TUJUAN & RUJUKAN</p><h1 tabIndex={-1}>Rasa ingin tahu.<br /><em>Berpijak pada bukti.</em></h1><p>ScopeLahan adalah permainan edukasi berbasis web untuk mahasiswa yang belajar mengidentifikasi lahan basah melalui citra satelit.</p></div><div className="about-body"><section><h2>Belajar membaca, bukan sekadar menebak.</h2><p>Pembelajaran dimulai dari dasar interpretasi citra, dilanjutkan pengenalan lahan basah, contoh beranotasi, latihan terarah, tantangan identifikasi, dan penjelasan hasil. Tahap pengembangan ini menyediakan fondasi aplikasi dan materi pengantar.</p><p>Tujuannya adalah melatih pengamatan dan penalaran. Dugaan dari citra perlu dibedakan dari klasifikasi yang sudah didukung bukti.</p></section><section><h2>Yang tersedia saat ini</h2><p>Tiga materi dasar dan pengantar alur penyelidikan dapat dibuka tanpa akun. Kasus interaktif, evaluasi jawaban, dan penyimpanan kemajuan belum tersedia.</p><p>Cakupan Indonesia serta kategori sungai, rawa, mangrove, dan sawah masih merupakan asumsi awal. Pilihan autentikasi Google melalui Supabase dengan mode tamu belum diputuskan dan belum diterapkan.</p></section><section id="sumber"><p className="eyebrow">JEJAK RUJUKAN</p><h2>Sumber untuk catatan ini.</h2><p>Materi diringkas dalam bahasa Indonesia. Sumber mendukung konsep dasar, bukan memverifikasi objek pada gambar tertentu.</p><div className="reference-list">{Object.entries(sources).map(([id, source]) => <div key={id}><span className="reference-publisher">{source.publisher}</span><h3><a href={source.url} target="_blank" rel="noreferrer">{source.title}<ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a></h3><p>{source.note}</p><span className="verification">{id === 'ramsar' ? 'Verifikasi terbatas: ringkasan terindeks' : 'Konsep diperiksa pada sumber'} · 16 November 2026</span></div>)}</div></section><section><h2>Transparansi ilustrasi</h2><p>Skema bentang dan tanda merek dibuat khusus untuk ScopeLahan. Skema bukan citra satelit, tidak mewakili lokasi nyata, dan tidak dipakai sebagai bukti klasifikasi. Koleksi citra pembelajaran masih perlu dikurasi beserta sumber, izin, dan penjelasannya.</p></section></div></>
}

export function NotFoundPage() {
  return <section className="not-found"><span className="eyebrow">CATATAN TIDAK DITEMUKAN / 404</span><MoveUpRight size={64} strokeWidth={1} aria-hidden="true" /><h1 tabIndex={-1}>Sepertinya kita<br /><em>keluar jalur.</em></h1><p>Halaman yang kamu cari tidak tersedia. Kembali ke beranda atau buka materi untuk melanjutkan penjelajahan.</p><div className="actions"><Link className="button primary" to="/">Kembali ke beranda <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button secondary" to="/materi">Buka materi</Link></div></section>
}
