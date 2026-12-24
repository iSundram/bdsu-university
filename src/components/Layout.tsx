import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  X,
  Youtube,
  Send,
} from 'lucide-react'
import { FACULTIES, UNIVERSITY } from '../data/site'

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academics', to: '/academics', mega: true },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Campus', to: '/campus' },
  { label: 'Notices', to: '/notices' },
  { label: 'Contact', to: '/contact' },
]

const SOCIALS = [
  { Icon: Facebook, href: 'https://www.facebook.com/vewt.rk/', label: 'Facebook' },
  { Icon: Twitter, href: 'https://twitter.com/VananchalTrust', label: 'Twitter' },
  { Icon: Instagram, href: 'https://www.instagram.com/admission.vewt/', label: 'Instagram' },
  { Icon: Linkedin, href: 'https://www.linkedin.com/feed/', label: 'LinkedIn' },
  { Icon: Youtube, href: 'https://www.youtube.com/@BABUDINESHSINGHUNIVERSITY', label: 'YouTube' },
]

/** Global press ripple for every .btn, like a tactile pill click. */
function RippleEffect() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('.btn') as HTMLElement | null
      if (!target) return
      const rect = target.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const span = document.createElement('span')
      span.className = 'ripple'
      span.style.width = span.style.height = `${size}px`
      span.style.left = `${e.clientX - rect.left - size / 2}px`
      span.style.top = `${e.clientY - rect.top - size / 2}px`
      target.appendChild(span)
      window.setTimeout(() => span.remove(), 650)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])
  return null
}

/** Three-line trigger that morphs into a close icon. */
function MenuLines({ open }: { open: boolean }) {
  return (
    <span className={`menu-lines ${open ? 'is-open' : ''}`} aria-hidden="true">
      <i /><i /><i />
    </span>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="Babu Dinesh Singh University — home">
            <img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="brand__full" />
            <img src="/assets/logo-seal.png" alt="Babu Dinesh Singh University" className="brand__seal" />
          </Link>
          <nav className="nav" aria-label="Primary">
            {NAV.map((item) => (
              <div className="nav__item" key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`} end={item.to === '/'}>
                  {item.label}
                  {item.mega && <ChevronDown size={13} />}
                </NavLink>
                {item.mega && (
                  <div className="mega">
                    <div className="mega__head">
                      <span className="eyebrow eyebrow--plain">16 Faculties · 70+ Programmes</span>
                      <Link to="/academics" className="link-arrow">
                        Explore all <ArrowUpRight size={14} />
                      </Link>
                    </div>
                    <div className="mega__grid">
                      {FACULTIES.map((f) => (
                        <Link key={f.id} to={`/academics?faculty=${f.id}`} className="mega__link">
                          {f.name.replace('Faculty of ', '')}
                          <ArrowUpRight size={13} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <Link to="/admissions" className="btn btn--dark btn--sm">
              Apply Now <ArrowUpRight size={15} />
            </Link>
            <button
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <MenuLines open={open} />
            </button>
          </div>
        </div>
        <div className="header-dock" aria-hidden={!scrolled}>
          <Link to="/" className="header-dock__brand" aria-label="Babu Dinesh Singh University — home">
            <img src="/assets/logo.png" alt="Babu Dinesh Singh University" />
          </Link>
          <div className="header-dock__right">
            <span className="header-dock__label">Menu</span>
            <button
              className={`menu-toggle menu-toggle--dock ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              tabIndex={scrolled ? 0 : -1}
            >
              <MenuLines open={open} />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <button className="menu-overlay__backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
        <div className="menu-card" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="menu-bar">
            <Link to="/" onClick={() => setOpen(false)} aria-label="Babu Dinesh Singh University — home">
              <img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="menu-bar__logo" />
            </Link>
            <div className="menu-bar__right">
              <span className="menu-bar__close-label">Close</span>
              <button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
                <MenuLines open />
              </button>
            </div>
          </div>

          <nav className="menu-list" aria-label="Full menu">
            {NAV.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                className="menu-item"
                style={{ transitionDelay: open ? `${140 + i * 55}ms` : '0ms' }}
                onClick={() => setOpen(false)}
              >
                <span className="menu-item__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu-item__label">{item.label}</span>
                <span className="menu-item__arrow"><ArrowUpRight size={22} /></span>
              </Link>
            ))}
          </nav>

          <div className="menu-card__foot">
            <div className="menu-card__contact">
              <a href={`tel:${UNIVERSITY.phones[0].replace(/\s/g, '')}`}><Phone size={13} /> {UNIVERSITY.phones[0]}</a>
              <a href={`mailto:${UNIVERSITY.emails[0]}`}><Mail size={13} /> {UNIVERSITY.emails[0]}</a>
            </div>
            <div className="menu-card__socials">
              {SOCIALS.map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <img src="/assets/logo.png" alt="Babu Dinesh Singh University" />
              <p>
                A state private university in Garhwa, Jharkhand — bringing medicine, engineering, pharmacy, nursing, law
                and the liberal arts together since 2023.
              </p>
              <p className="footer__motto">{UNIVERSITY.motto}</p>
              <div className="footer__social" style={{ marginTop: 18 }}>
                {SOCIALS.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
            <div className="footer__col">
              <h4>Explore</h4>
              <Link to="/about">About BDSU</Link>
              <Link to="/academics">Academic Programmes</Link>
              <Link to="/admissions">Admissions & Fees</Link>
              <Link to="/campus">Campus Life</Link>
              <Link to="/notices">Notices & News</Link>
              <Link to="/contact">Contact & Directory</Link>
            </div>
            <div className="footer__col">
              <h4>Resources</h4>
              <Link to="/about#prospectus">Prospectus 2026–27</Link>
              <Link to="/about#disclosure">Mandatory Public Disclosure</Link>
              <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/UGC-Proforma-of-information-by-State-Private-Universities_compressed.pdf" target="_blank" rel="noreferrer">UGC Proforma</a>
              <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Anti-Ragging Cell</a>
              <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Photo & Video Gallery</a>
            </div>
            <div className="footer__col">
              <h4>Stay in the loop</h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                Notices, admissions and campus updates — straight to your inbox.
              </p>
              <form
                className="footer__newsletter"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email.trim()) setDone(true)
                }}
              >
                <input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" required />
                <button type="submit" aria-label="Subscribe"><Send size={15} /></button>
              </form>
              {done && <p className="footer__note">Thank you — we'll keep you posted.</p>}
              <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                <span style={{ display: 'inline-flex', gap: 6 }}><Phone size={13} /> {UNIVERSITY.phones[0]}</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', display: 'flex', gap: 6, marginTop: 6 }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: 3 }} /> {UNIVERSITY.address}
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} {UNIVERSITY.name}, Garhwa. All rights reserved.</span>
            <span>Estd. 2023 · Jharkhand Act No. 06, 2023</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <RippleEffect />
      <Header />
      <ScrollToTop />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
