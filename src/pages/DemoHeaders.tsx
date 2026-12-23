import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, MoveVertical, Sparkles, Monitor, Smartphone } from 'lucide-react'
import '../styles/demo.css'

function PreviewCard({
  n,
  name,
  desc,
  specs,
  recommend,
  hero = 'dark',
  render,
}: {
  n: string
  name: string
  desc: string
  specs: string[]
  recommend?: boolean
  hero?: 'dark' | 'light'
  render: (scrolled: boolean) => React.ReactNode
}) {
  const [scrolled, setScrolled] = useState(false)
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop')
  return (
    <article className="demo-card">
      <div className="demo-card__meta">
        <div>
          <span className="demo-card__num">{n}</span>
          <div className="demo-card__title">
            <h2>{name}</h2>
            {recommend && <span className="demo-card__rec">Recommended</span>}
          </div>
          <p>{desc}</p>
          <div className="demo-card__specs">
            {specs.map((s) => <span key={s}>{s}</span>)}
          </div>
        </div>
        <div className="demo-card__ctrl" style={{ flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          <div className="view-toggle">
            <button className={view === 'desktop' ? 'is-active' : ''} onClick={() => setView('desktop')}><Monitor size={12} /> Desktop</button>
            <button className={view === 'mobile' ? 'is-active' : ''} onClick={() => setView('mobile')}><Smartphone size={12} /> Mobile</button>
          </div>
          <button className="stage__scroll-toggle" onClick={() => setScrolled((s) => !s)}>
            <MoveVertical size={13} /> {scrolled ? 'Scrolled state' : 'Preview scrolled state'}
          </button>
        </div>
      </div>

      <div className={`stage ${scrolled ? 'is-scrolled' : ''} ${view === 'mobile' ? 'is-mobile' : ''}`}>
        <div className="stage__chrome">
          <i /><i /><i /><span>bdsu.ac.in</span>
        </div>
        <div className="stage__body">
          <div className="stage__page">
            {render(scrolled)}
            <div className={`stage__hero ${hero === 'dark' ? 'stage__hero--dark' : 'stage__hero--light'}`}>
              <small>✦ Your future, your way</small>
              <h3>Knowledge is <em>greatest wealth.</em></h3>
              <p>A state private university in Garhwa — 16 faculties, 70+ programmes, one community.</p>
              <span className="btn btn--light btn--sm">Explore Programmes <ArrowUpRight size={13} /></span>
            </div>
          </div>
        </div>
      </div>

      <div className="demo-card__foot">
        <small>Hover the navigation, links and CTA to preview interactions. Toggle the scrolled state above.</small>
        <div className="demo-card__delight">
          <span><Sparkles size={12} /> Smooth cubic-bezier motion</span>
        </div>
      </div>
    </article>
  )
}

const NAV = ['Home', 'About', 'Academics', 'Admissions', 'Campus', 'Contact']

export default function DemoHeaders() {
  return (
    <div className="demo-page">
      <div className="container">
        <div className="demo-top">
          <div className="demo-top__bar">
            <Link to="/" className="demo-back"><ArrowLeft size={14} /> Back to site</Link>
            <span className="demo-top__tag">Design review · Header concepts</span>
          </div>
        </div>

        <div className="demo-head">
          <span className="eyebrow">Header exploration</span>
          <h1>Five headers. <em>Pick your favourite.</em></h1>
          <p>
            Each concept is a live, interactive mini-preview of the BDSU navigation. Hover the links, buttons and search,
            or switch on the scrolled state to see how the header condenses on the page.
          </p>
          <span className="demo-head__hint"><i /> Tell us which number you want — we’ll ship it sitewide.</span>
        </div>

        <div className="demo-list">
          <PreviewCard
            n="01"
            name="Floating Pill"
            desc="Three floating clusters — a white logo pill, a centered glass nav pill and a dark CTA pill. On scroll the whole header condenses and snaps to a frosted bar."
            specs={['Glass blur', 'Pill nav', 'Scroll morph', 'Mega-menu ready']}
            render={(scrolled) => (
              <div className={`dh dh1 ${scrolled ? 'scrolled' : ''}`}>
                <span className="dh__logo"><img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="dh-logo-full" /><img src="/assets/logo-seal.png" alt="BDSU" className="dh-logo-seal" /><button className="dh__burger" aria-label="Menu"><span /><span /></button></span>
                <nav className="dh__nav">
                  <div className="dh__links">
                    {NAV.map((l, i) => <a key={l} href="#" className={i === 0 ? 'active' : ''} onClick={(e) => e.preventDefault()}>{l}</a>)}
                  </div>
                </nav>
                <span className="dh__cta">Apply Now <ArrowUpRight size={12} /></span>
              </div>
            )}
          />

          <PreviewCard
            n="02"
            name="Notched Tabs"
            desc="A reference-inspired cut-out header: the logo tab and dark CTA tab notch into the top of the rounded hero, with the nav floating between them and a scroll progress line beneath."
            specs={['Cut-out tabs', 'Progress bar', 'Orange active dot', 'Hero-integrated']}
            render={(scrolled) => (
              <div className={`dh dh2 ${scrolled ? 'scrolled' : ''}`}>
                <span className="dh__notch dh__notch--logo"><span className="dh__logo"><img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="dh-logo-full" /><img src="/assets/logo-seal.png" alt="BDSU" className="dh-logo-seal" /><button className="dh__burger" aria-label="Menu"><span /><span /></button></span></span>
                <nav className="dh__nav">
                  <div className="dh__links">
                    {NAV.map((l, i) => <a key={l} href="#" className={i === 0 ? 'active' : ''} onClick={(e) => e.preventDefault()}>{l}</a>)}
                  </div>
                </nav>
                <span className="dh__notch dh__notch--cta">Apply Now <ArrowUpRight size={12} /></span>
                <span className="dh__progress" />
              </div>
            )}
          />

          <PreviewCard
            n="03"
            name="Glass Ribbon"
            desc="A full-width frosted ribbon with underline-sweep links, a live admissions status pulse, and a magnetic CTA whose label expands and whose icon rotates 45° on hover."
            specs={['Frosted ribbon', 'Underline sweep', 'Pulse status', 'Magnetic CTA']}
            render={(scrolled) => (
              <div className={`dh dh3 ${scrolled ? 'scrolled' : ''}`}>
                <span className="dh__logo"><img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="dh-logo-full" /><img src="/assets/logo-seal.png" alt="BDSU" className="dh-logo-seal" /><button className="dh__burger" aria-label="Menu"><span /><span /></button></span>
                <nav className="dh__links">
                  {NAV.map((l, i) => <a key={l} href="#" className={i === 0 ? 'active' : ''} onClick={(e) => e.preventDefault()}>{l}</a>)}
                </nav>
                <span className="dh__status"><i /> Admissions open</span>
                <span className="dh__magnetic"><span>Apply now</span><b><ArrowUpRight size={12} /></b></span>
              </div>
            )}
          />

          <PreviewCard
            n="04"
            name="Editorial Numbered"
            desc="A print-inspired header with an italic serif wordmark, numbered nav items (01–06) and hover underlines — paired with an outline CTA that fills black on hover."
            specs={['Serif wordmark', 'Numbered links', 'Hover underline', 'Outline → fill CTA']}
            hero="light"
            render={(scrolled) => (
              <div className={`dh dh4 ${scrolled ? 'scrolled' : ''}`}>
                <span className="dh__logo"><img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="dh-logo-full" /><img src="/assets/logo-seal.png" alt="BDSU" className="dh-logo-seal" /><button className="dh__burger" aria-label="Menu"><span /><span /></button></span>
                <nav className="dh__links">
                  {NAV.map((l, i) => (
                    <a key={l} href="#" className={i === 0 ? 'active' : ''} onClick={(e) => e.preventDefault()}>
                      {l}<sup>{String(i + 1).padStart(2, '0')}</sup>
                    </a>
                  ))}
                </nav>
                <span className="dh__cta">Apply Now <ArrowUpRight size={12} /></span>
              </div>
            )}
          />

          <PreviewCard
            n="05"
            name="Command Center"
            desc="A search-first utility header with a ⌘K programme search pill, segmented navigation, and a mega-dropdown of faculties that reveals on hover — built for 70+ programmes."
            specs={['⌘K search pill', 'Segmented nav', 'Faculty mega-menu', 'Utility-first']}
            render={(scrolled) => (
              <div className={`dh dh5 ${scrolled ? 'scrolled' : ''}`}>
                <span className="dh__logo"><img src="/assets/logo.png" alt="Babu Dinesh Singh University" className="dh-logo-full" /><img src="/assets/logo-seal.png" alt="BDSU" className="dh-logo-seal" /><button className="dh__burger" aria-label="Menu"><span /><span /></button></span>
                <span className="dh__search">Search programmes… <kbd>⌘K</kbd></span>
                <nav className="dh__seg">
                  {NAV.slice(0, 5).map((l, i) => <a key={l} href="#" className={i === 0 ? 'active' : ''} onClick={(e) => e.preventDefault()}>{l}</a>)}
                </nav>
                <span className="dh__cta">Apply Now <ArrowUpRight size={12} /></span>
                <div className="dh5__mega">
                  {['Pharmacy', 'Engineering & Technology', 'Information Technology', 'Science', 'Management Studies', 'Law', 'Nursing & Allied Health', 'Dental Science', 'Homoeopathy', 'Agriculture'].map((f) => (
                    <a key={f} href="#" onClick={(e) => e.preventDefault()}>{f} <ArrowUpRight size={11} /></a>
                  ))}
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  )
}
