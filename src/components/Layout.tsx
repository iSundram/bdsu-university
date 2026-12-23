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

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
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
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__contact">
            <span><Phone size={13} /> {UNIVERSITY.phones[0]}</span>
            <span><Mail size={13} /> {UNIVERSITY.emails[0]}</span>
          </div>
          <div className="topbar__links">
            <a href="/#campus">Campus</a>
            <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Students</a>
            <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Staff</a>
            <a href="/notices">Notices</a>
            <a href="https://bdsu.ac.in/wp-content/uploads/2026/09/BDSU-PROSPECTUS.pdf" target="_blank" rel="noreferrer">Prospectus</a>
          </div>
        </div>
      </div>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="Babu Dinesh Singh University — home">
            <img src="/assets/logo.png" alt="Babu Dinesh Singh University" />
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
          <img src="/assets/logo.png" alt="BDSU" />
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
    <footer className="footer grain">
      <div className="footer__top">
        <div className="container">
          <div className="footer__cta">
            <div>
              <span className="eyebrow" style={{ color: 'var(--mint)' }}>Join the class of 2026</span>
              <h2 style={{ marginTop: 16 }}>Your future starts <em>right here.</em></h2>
              <p className="footer__motto">{UNIVERSITY.motto}</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/admissions" className="btn btn--saffron">Apply Now <ArrowUpRight size={16} /></Link>
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--ghost" style={{ borderColor: 'rgba(251,249,243,0.3)', color: 'var(--paper)' }}>
                Prospectus
              </a>
            </div>
          </div>

          <div className="footer__grid">
            <div className="footer__brand">
              <img src="/assets/logo.png" alt="Babu Dinesh Singh University" />
              <p>
                {UNIVERSITY.name}, Garhwa — a state private university established in 2023. A hub for medicine, dental, pharmacy,
                nursing, paramedical, homoeopathy, law, engineering and education in Jharkhand.
              </p>
              <p style={{ marginTop: 14, color: 'var(--saffron)', fontFamily: 'var(--font-dev)' }}>{UNIVERSITY.motto}</p>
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
              <h4>Quick Links</h4>
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer">Prospectus 2026–27</a>
              <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/public_disclosure.pdf" target="_blank" rel="noreferrer">Mandatory Public Disclosure</a>
              <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/UGC-Proforma-of-information-by-State-Private-Universities_compressed.pdf" target="_blank" rel="noreferrer">UGC Proforma</a>
              <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Anti-Ragging Cell</a>
              <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Alumni Association</a>
              <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">Photo & Video Gallery</a>
            </div>
            <div className="footer__col">
              <h4>Stay in the loop</h4>
              <p style={{ fontSize: '0.84rem', color: 'rgba(251,249,243,0.68)' }}>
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
              {done && <p className="footer__note" style={{ color: 'var(--mint)' }}>Thank you — we'll keep you posted.</p>}
              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: '0.78rem', color: 'rgba(251,249,243,0.7)' }}>
                <span style={{ display: 'inline-flex', gap: 6 }}><Phone size={13} /> {UNIVERSITY.phones[0]}</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(251,249,243,0.7)', display: 'flex', gap: 6, marginTop: 6 }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: 3 }} /> {UNIVERSITY.address}
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} {UNIVERSITY.name}, Garhwa. All rights reserved.</span>
            <div className="footer__social">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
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
      <Header />
      <ScrollToTop />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
