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
  Menu,
  Phone,
  Search,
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
    return () => {
      document.body.style.overflow = ''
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
            <Link to="/academics" className="nav__icon-btn" aria-label="Search programmes">
              <Search size={17} />
            </Link>
            <Link to="/admissions" className="btn btn--dark btn--sm">
              Apply Now <ArrowUpRight size={15} />
            </Link>
            <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <img src="/assets/logo.png" alt="Babu Dinesh Singh University" />
          <button className="nav__icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="mobile-menu__links" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label} <span>{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <Link to="/admissions" className="btn btn--dark" onClick={() => setOpen(false)}>
            Apply for 2026–27 <ArrowUpRight size={16} />
          </Link>
          <a href={`tel:${UNIVERSITY.phones[0].replace(/\s/g, '')}`}><Phone size={14} style={{ verticalAlign: -2, marginRight: 6 }} />{UNIVERSITY.phones[0]}</a>
          <a href={`mailto:${UNIVERSITY.emails[0]}`}><Mail size={14} style={{ verticalAlign: -2, marginRight: 6 }} />{UNIVERSITY.emails[0]}</a>
          <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{UNIVERSITY.address}</span>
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
              <Link to="/about#prospectus">Prospectus 2026–27</Link>
              <Link to="/about#disclosure">Public Self-Disclosure</Link>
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
