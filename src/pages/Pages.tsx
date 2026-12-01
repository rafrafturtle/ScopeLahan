import { ArrowRight, ArrowLeft, BookOpen, ScanEye, Tags, MessageSquareText } from 'lucide-react'

import { Link, useParams } from 'react-router-dom'

import { FieldSketch } from '../components/FieldSketch'

import { LandscapeExplorer, PerspectiveExample, VisualFigure } from '../components/Visuals'

import { materials } from '../features/materials/content'



import { chapterVisuals, photos, satelliteVisual } from '../features/materials/visuals'

import { TeachingExample } from '../features/materials/TeachingExample'

import { KnowledgeCheck } from '../features/materials/KnowledgeCheck'




import { playableCases } from '../features/investigation/caseRegistry'
import { ResumePanel } from '../features/investigation/ResumePanel'



const steps = [

  { title: 'Pelajari konsep', icon: BookOpen },

  { title: 'Amati petunjuk', icon: ScanEye },

  { title: 'Tentukan identifikasi', icon: Tags },

  { title: 'Tinjau pembahasan', icon: MessageSquareText },

]



function MaterialList() {

  return <ol className="chapter-cards">{materials.map(material => {

    const asset = chapterVisuals[material.thumbnail]

    return <li key={material.slug}><Link className="chapter-card" to={`/materi/${material.slug}`}>

      <div className="chapter-card-image"><img src={asset.smallSrc ?? asset.src} width={asset.width} height={asset.height} alt="" loading="lazy" /></div>

      <div className="chapter-card-body"><p className="eyebrow"><span className="chapter-card-index">Bab {material.number}</span><span>{material.sections.length} subbab</span></p><h3>{material.title}</h3><p>{material.description}</p></div>

      <span className="chapter-card-action">Buka bab <ArrowRight size={18} aria-hidden="true" /></span>

    </Link></li>

  })}</ol>

}



export function HomePage() {

  return <>

    <section className="workspace-welcome"><div><span className="eyebrow">Ruang belajar</span><h1 tabIndex={-1}>Selamat datang di ScopeLahan.</h1><p>Mulai dari konsep, temukan petunjuk pada citra, lalu coba identifikasimu.</p><div className="actions"><Link className="button primary" to="/materi">Pelajari Materi <ArrowRight size={18} aria-hidden="true" /></Link><Link className="button secondary" to="/penyelidikan">Mulai Penyelidikan <ArrowRight size={18} aria-hidden="true" /></Link></div></div><VisualFigure asset={satelliteVisual} caption="Citra nyata untuk belajar mengamati bentuk dan keterhubungan." eager /></section>

    <ResumePanel />

    <section aria-labelledby="materials-heading" className="learning-section"><div className="section-heading"><span className="eyebrow">Dasar pengamatanmu</span><h2 id="materials-heading">Kenali tiga bab pembelajaran</h2><p>Belum tahu mulai dari mana? Ikuti urutannya, lalu mulai penyelidikan.</p></div><MaterialList /></section>

    <section className="how-to" aria-labelledby="how-heading"><h2 id="how-heading">Cara belajar</h2><ol>{steps.map(({ title, icon: Icon }) => <li key={title}><Icon size={20} aria-hidden="true" /><span>{title}</span></li>)}</ol></section>

  </>

}



export function MaterialsPage() {

  return <><header className="page-intro"><span className="eyebrow">Daftar Bab</span><h1 tabIndex={-1}>Materi pembelajaran</h1><p>Dari dasar citra hingga petunjuk visual. Pilih bab, lalu gunakan subbab di Daftar Bab untuk menelusuri topiknya.</p></header><section aria-labelledby="lesson-order"><div className="section-heading"><h2 id="lesson-order">Ikuti urutan pembelajaran</h2></div><MaterialList /></section><div className="overview-next"><p>Setiap bab memiliki tujuan belajar, contoh pengamatan, tiga pertanyaan opsional, dan rujukan.</p><Link className="text-link" to="/penyelidikan">Mulai Penyelidikan <ArrowRight size={18} aria-hidden="true" /></Link></div></>

}



export function MaterialPage() {

  const { slug } = useParams()

  const index = materials.findIndex(material => material.slug === slug)

  const material = materials[index]

  if (!material) return <NotFoundPage />

  const previous = materials[index - 1]

  const next = materials[index + 1]

  return <article className="lesson">

    <nav className="breadcrumbs" aria-label="Jejak halaman"><Link to="/materi">Ikhtisar semua bab</Link><span aria-hidden="true">/</span><span aria-current="page">Bab {material.number}</span></nav>

    <header className="page-intro"><span className="eyebrow">Bab {material.number} · {material.sections.length} subbab</span><h1 tabIndex={-1}>{material.title}</h1><p>{material.description}</p></header>

    <section className="objectives" aria-labelledby="objectives-heading"><h2 id="objectives-heading">Tujuan belajar</h2><ul>{material.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul></section>

    <div className="lesson-body">{material.sections.map(section => <section key={section.id} className="lesson-section"><h2 id={section.id} tabIndex={-1}>{section.heading}</h2><p>{section.body}</p>{section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}

      {section.visual === 'perspective' && <PerspectiveExample />}

      {section.visual === 'landscapes' && <LandscapeExplorer lesson />}

      {section.visual === 'observation' && <div className="chapter-observation"><VisualFigure asset={satelliteVisual} caption="Citra Mahakam tanpa penanda. Amati bentuk alur dan petak sebelum membaca contoh deteksi di bawah." /><p>Yang dapat dicatat dari gambar: bentuk memanjang, sambungan antarcabang, dan susunan petak. Jenis objek dan penggunaan lahannya memerlukan konteks serta rujukan.</p></div>}

      {section.visual === 'teaching' && <><TeachingExample key={material.slug} /><section className="lesson-illustration" aria-label="Bandingkan dengan skema"><h3>Bandingkan dengan skema</h3><FieldSketch /></section></>}

    </section>)}

      <aside className="takeaway"><h2>Hal yang perlu diingat</h2><p>{material.takeaway}</p></aside>

      <KnowledgeCheck key={material.slug} chapterId={material.slug} />

      <p className="lesson-sources"><Link className="text-link" to="/kredit">Kredit & Referensi</Link></p>

    </div>

    <nav className="lesson-pagination" aria-label="Bab sebelum dan sesudah"><Link className="back-link" to={previous ? `/materi/${previous.slug}` : '/materi'}><ArrowLeft size={17} aria-hidden="true" />{previous ? 'Bab sebelumnya' : 'Ikhtisar semua bab'}</Link><Link className="button primary" to={next ? `/materi/${next.slug}` : '/penyelidikan'}>{next ? 'Bab berikutnya' : 'Mulai Penyelidikan'}<ArrowRight size={18} aria-hidden="true" /></Link></nav>

  </article>

}



export function AboutPage() {
  return <><section className="about-intro"><header className="page-intro"><h1 tabIndex={-1}>Tentang ScopeLahan</h1><p>Belajar mengenali lahan basah dari bentuk, pola, dan hubungan antarobjek pada citra satelit.</p></header><VisualFigure asset={photos.mangrove} caption="Contoh vegetasi pesisir Sundarbans." /></section><div className="about-body"><section><h2>Amati, tandai, lalu periksa alasanmu</h2><p>Tiga bab membantumu memahami citra, ragam lahan basah, dan petunjuk visual. Dalam permainan, {playableCases.length} kasus diacak bergiliran. Lokasi dan jenis objek harus tepat untuk melanjutkan.</p></section><section><h2>Belajar dari perbandingan</h2><p>Sesudah menjawab, bandingkan kotakmu dengan acuan dan baca alasannya. Contoh dapat muncul kembali. Hitungan jawaban beruntun membantu mengikuti permainan, bukan mengukur penguasaan.</p></section><section><h2>Di browser ini</h2><p>Permainan dapat dilanjutkan dari perangkat yang sama bila penyimpanan tersedia. Tidak perlu akun. Riwayat belum tersinkron ke perangkat lain.</p></section><Link className="button secondary" to="/kredit">Kredit & Referensi</Link></div></>
}

export function NotFoundPage() {

  return <section className="page-intro not-found"><p className="error-code">404</p><h1 tabIndex={-1}>Halaman tidak ditemukan</h1><p>Halaman yang kamu cari tidak tersedia. Kembali ke beranda atau buka daftar materi.</p><div className="actions"><Link className="button primary" to="/beranda">Kembali ke beranda <ArrowRight size={18} aria-hidden="true" /></Link><Link className="button secondary" to="/materi">Buka materi</Link></div></section>

}
