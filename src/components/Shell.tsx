import { useEffect, useRef, useState } from 'react'
import { BookOpen, Compass, House, Info, Menu, X, History, ChevronDown } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLearning } from '../features/investigation/learningContext'
import { useGame } from '../features/investigation/gameContext'
import { materials } from '../features/materials/content'

const navigation = [
  { to: '/beranda', label: 'Beranda', icon: House },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/penyelidikan', label: 'Penyelidikan', icon: Compass },
  { to: '/progres', label: 'Riwayat Belajar', icon: History },
  { to: '/tentang', label: 'Tentang', icon: Info },
]

function hashId(hash: string) {
  try { return decodeURIComponent(hash.slice(1)) } catch { return '' }
}

function MaterialOutline({ slug, activeSection, close }: { slug?: string; activeSection: string | null; close: () => void }) {
  const [expanded, setExpanded] = useState(() => new Set([slug ?? materials[0].slug]))
  return <nav className="material-outline" aria-label="Daftar Bab">
    <Link to="/beranda" onClick={close}><House size={18} aria-hidden="true" />Beranda</Link>
    <NavLink to="/materi" end onClick={close}><BookOpen size={18} aria-hidden="true" />Ikhtisar semua bab</NavLink>
    <span className="outline-label">Materi pembelajaran</span>
    {materials.map(material => <div className={`outline-chapter ${slug === material.slug ? 'current-chapter' : ''}`} key={material.slug}>
      <button type="button" aria-expanded={expanded.has(material.slug)} aria-controls={`outline-${material.slug}`} onClick={() => setExpanded(current => {
        const next = new Set(current)
        if (next.has(material.slug)) next.delete(material.slug)
        else next.add(material.slug)
        return next
      })}><span className="chapter-index">{material.number}</span><span>{material.title}</span><ChevronDown size={16} aria-hidden="true" /></button>
      <div id={`outline-${material.slug}`} hidden={!expanded.has(material.slug)} className="outline-sections">
        <Link to={`/materi/${material.slug}`} aria-current={slug === material.slug && !activeSection ? 'page' : undefined} onClick={close}>Ikhtisar bab</Link>
        {material.sections.map(section => <Link key={section.id} to={`/materi/${material.slug}#${section.id}`} aria-current={slug === material.slug && activeSection === section.id ? 'location' : undefined} onClick={close}>{section.heading}</Link>)}
      </div>
    </div>)}
    <Link className="outline-practice" to="/penyelidikan" onClick={close}><Compass size={18} aria-hidden="true" />Mulai Penyelidikan</Link>
  </nav>
}

function Navigation({ materialMode, activeSection }: { materialMode: boolean; activeSection: string | null }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const slug = materials.find(item => pathname === `/materi/${item.slug}`)?.slug
  return <header className="app-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <div className="brand-bar">
      <Link className="brand" to="/beranda" aria-label="ScopeLahan, beranda" onClick={() => setOpen(false)}><img src="/brand.svg" width="36" height="36" alt="" /><span>ScopeLahan</span></Link>
      <span className="app-description">Pembelajaran identifikasi lahan basah</span>
      <button ref={toggle} className={`menu-toggle ${materialMode ? 'outline-toggle' : ''}`} type="button" aria-expanded={open} aria-controls="navigation" aria-label={materialMode ? 'Daftar Bab' : open ? 'Tutup navigasi' : 'Buka navigasi'} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}{materialMode && <span>Daftar Bab</span>}</button>
    </div>
    <div id="navigation" className={`navigation-wrap ${open ? 'is-open' : ''}`}>
      {materialMode ? <MaterialOutline slug={slug} activeSection={activeSection} close={() => setOpen(false)} /> : <nav aria-label="Navigasi utama">{navigation.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setOpen(false)}><Icon size={20} aria-hidden="true" /><span>{label}</span></NavLink>)}</nav>}
    </div>
  </header>
}

export function Shell() {
  const learning = useLearning()
  const game = useGame()
  const { pathname, hash, key } = useLocation()
  const materialMode = pathname === '/materi' || pathname.startsWith('/materi/')
  const material = materials.find(item => pathname === `/materi/${item.slug}`)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  useEffect(() => {
    const heading = document.querySelector('h1')
    document.title = `${heading?.innerText.replace(/\s+/g, ' ').trim() ?? 'Pembelajaran lahan basah'} | ScopeLahan`
    const id = hashId(hash)
    const target = id ? document.getElementById(id) : null
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      heading?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])
  useEffect(() => {
    let frame = 0
    let firstRead = true
    const linkedSection = material?.sections.find(section => section.id === hashId(hash))?.id ?? null
    function update() {
      frame = 0
      if (window.innerWidth <= 760 && document.getElementById('navigation')?.classList.contains('is-open')) return
      const offset = window.innerWidth <= 760 ? 28 : 100
      let visible: string | null = null
      for (const section of material?.sections ?? []) {
        const heading = document.getElementById(section.id)
        if (heading && heading.getBoundingClientRect().top <= offset) visible = section.id
      }
      const initialRead = firstRead
      firstRead = false
      setActiveSection(previous => visible ?? (initialRead ? linkedSection : material?.sections.some(section => section.id === previous) ? previous : linkedSection))
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [material, hash])
  return <div className={`app-frame ${materialMode ? 'material-mode' : ''}`}>
    <a className="skip-link" href="#konten">Lewati ke konten utama</a>
    <Navigation key={pathname} materialMode={materialMode} activeSection={activeSection} />
    <main className="workspace" id="konten" tabIndex={-1}>
      {[{ name: 'permainan', store: game }, { name: 'sesi lama', store: learning }].map(({ name, store }) => (store.issue || store.conflict) && <aside key={name} className="storage-notice" aria-label={`Status penyimpanan ${name}`}><p role="status">{store.conflict ? `Rekaman ${name} berubah di tab lain. Penulisan dihentikan sampai kamu memuat ulang; perubahan di memori yang belum tersimpan akan hilang.` : store.issue}</p>
        {store.conflict ? <button type="button" className="button secondary" onClick={() => window.location.reload()}>Muat ulang rekaman</button> : <Link className="text-link" to="/progres">Kelola rekaman browser</Link>}</aside>)}
      <Outlet />
      <footer className="app-footer"><span>ScopeLahan</span><Link to="/kredit">Kredit & Referensi</Link></footer>
    </main>
  </div>
}
