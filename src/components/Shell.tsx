import { useEffect, useRef, useState } from 'react'
import { BookOpen, Compass, House, Info, Menu, X, ArrowUpRight, Sprout } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const navigation = [
  { to: '/', label: 'Beranda', icon: House },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/penyelidikan', label: 'Penyelidikan', icon: Compass },
  { to: '/tentang', label: 'Tentang & Sumber', icon: Info },
]

function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <aside className="sidebar" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
    }}>
      <div className="brand-row">
        <Link className="brand" to="/" aria-label="ScopeLahan, beranda" onClick={() => setOpen(false)}>
          <img src="/brand.svg" width="42" height="42" alt="" /><span>ScopeLahan<span className="brand-subtitle">BACA BUMI, TEMUKAN MAKNA.</span></span>
        </Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div id="navigation" className={`navigation-wrap ${open ? 'is-open' : ''}`}>
        <p className="sidebar-label">BUKU LAPANGAN</p>
        <nav aria-label="Navigasi utama">
          {navigation.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'} onClick={() => { setOpen(false); toggle.current?.focus() }}><Icon size={19} aria-hidden="true" /><span>{label}</span><span className="nav-indicator" aria-hidden="true" /></NavLink>)}
        </nav>
        <div className="sidebar-note"><Sprout size={27} strokeWidth={1.4} aria-hidden="true" /><p>Mulai dari rasa ingin tahu.<br />Lanjutkan dengan bukti.</p><Link to="/materi/membaca-petunjuk-pada-citra" onClick={() => setOpen(false)}>Kenali petunjuk visual <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        <div className="sidebar-footer">Ruang belajar lahan basah<span>Amati dengan teliti. Simpulkan dengan hati-hati.</span></div>
      </div>
    </aside>
  )
}

export function Shell() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const heading = document.querySelector('h1')
    document.title = `${heading?.innerText.replace(/\s+/g, ' ').trim() ?? 'Catatan lapangan'} | ScopeLahan`
    if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      heading?.focus({ preventScroll: true })
      previous.current = pathname
    }
  }, [pathname])
  const label = pathname === '/' ? 'Beranda' : pathname.startsWith('/materi') ? 'Materi' : pathname === '/penyelidikan' ? 'Penyelidikan' : pathname === '/tentang' ? 'Tentang & Sumber' : 'Halaman tidak ditemukan'
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <Navigation key={pathname} />
      <div className="workspace">
        <header className="page-top"><span>Catatan lapangan <span aria-hidden="true">/</span> <strong>{label}</strong></span><span className="top-note"><span />Belajar mengamati Bumi</span></header>
        <main id="konten" tabIndex={-1}><Outlet /></main>
        <footer className="page-footer"><span>ScopeLahan <span aria-hidden="true">/</span> Belajar dari setiap petunjuk.</span><Link to="/tentang">Tentang pembelajaran <ArrowUpRight size={14} aria-hidden="true" /></Link></footer>
      </div>
    </>
  )
}
