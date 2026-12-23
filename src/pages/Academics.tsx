import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Search, X, Clock, Layers, Building2, Check } from 'lucide-react'
import { FACULTIES, PROGRAMS, type Level, type Program } from '../data/site'
import { Reveal, FacultyBadge } from '../components/ui'

const LEVELS: (Level | 'All')[] = ['All', 'UG', 'PG', 'Diploma', 'Certificate']

export default function Academics() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [faculty, setFaculty] = useState(params.get('faculty') ?? 'all')
  const [level, setLevel] = useState<Level | 'All'>('All')
  const [active, setActive] = useState<Program | null>(null)

  useEffect(() => {
    const prog = params.get('programme')
    if (prog) {
      const found = PROGRAMS.find((p) => p.name === prog)
      if (found) setActive(found)
    }
    const f = params.get('faculty')
    if (f) setFaculty(f)
  }, [params])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROGRAMS.filter((p) => {
      const fac = FACULTIES.find((f) => f.id === p.faculty)
      if (faculty !== 'all' && p.faculty !== faculty) return false
      if (level !== 'All' && p.level !== level) return false
      if (q && !`${p.name} ${fac?.name ?? ''} ${p.level}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [query, faculty, level])

  const closeModal = () => {
    setActive(null)
    if (params.get('programme')) {
      params.delete('programme')
      setParams(params, { replace: true })
    }
  }

  const clear = () => {
    setQuery('')
    setFaculty('all')
    setLevel('All')
    setParams({}, { replace: true })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / Academics</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>Academics</span>
              <h1>Find your <em>direction.</em></h1>
              <p className="lead">
                From creative thinking to technical expertise and compassionate care — explore 70+ programmes across 16
                faculties and find the path that matches your ambition.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="explorer">
            <aside className="explorer__filters">
              <div className="search-box">
                <Search size={16} />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search programmes…" aria-label="Search programmes" />
              </div>
              <div className="filter-group">
                <h4>Level</h4>
                <div className="filter-list">
                  {LEVELS.map((l) => (
                    <button key={l} className={`filter-pill ${level === l ? 'is-active' : ''}`} onClick={() => setLevel(l)}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h4>Faculty</h4>
                <div className="filter-list">
                  <button className={`filter-pill ${faculty === 'all' ? 'is-active' : ''}`} onClick={() => setFaculty('all')}>
                    All faculties
                  </button>
                  {FACULTIES.map((f) => (
                    <button key={f.id} className={`filter-pill ${faculty === f.id ? 'is-active' : ''}`} onClick={() => setFaculty(f.id)}>
                      {f.short}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div>
              <div className="explorer__head">
                <span className="explorer__count">
                  Showing <b>{filtered.length}</b> of {PROGRAMS.length} programmes
                </span>
                {(query || faculty !== 'all' || level !== 'All') && (
                  <button className="link-arrow" onClick={clear} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                    Clear filters <X size={14} />
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="empty-state">
                  <h3>No programmes found</h3>
                  <p>Try a different keyword or clear the filters to see everything on offer.</p>
                </div>
              ) : (
                <div className="explorer__grid">
                  {filtered.map((p, i) => (
                    <Reveal key={p.name} delay={Math.min(i * 25, 200)}>
                      <button className="p-card" style={{ width: '100%', height: '100%' }} onClick={() => setActive(p)}>
                        <div className="p-card__top">
                          <FacultyBadge faculty={p.faculty} small />
                          <span className="pill pill--outline" style={{ fontSize: '0.62rem' }}>{p.level}</span>
                        </div>
                        <h3>{p.name}</h3>
                        <small>{p.duration} · Full-time</small>
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 10 }}>
                          <small style={{ color: 'var(--forest)', fontWeight: 700 }}>View details</small>
                          <span className="p-card__arrow"><ArrowUpRight size={15} /></span>
                        </span>
                      </button>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="docs-grid">
            <div className="docs-card">
              <h3>Not sure where to start?</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 18 }}>
                Our admissions team can help you compare programmes, understand eligibility and plan your application.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/admissions" className="btn btn--dark btn--sm">Admissions & Fees <ArrowUpRight size={14} /></Link>
                <Link to="/contact" className="btn btn--ghost btn--sm">Talk to us</Link>
              </div>
            </div>
            <div className="docs-card">
              <h3>Download the prospectus</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 18 }}>
                Programme details, fee structure, eligibility and campus facilities — all in one place.
              </p>
              <a href="https://bdsu.ac.in/wp-content/uploads/2026/09/BDSU-PROSPECTUS.pdf" target="_blank" rel="noreferrer" className="btn btn--saffron btn--sm">
                Download PDF <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {active && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={active.name}>
            <button className="modal__close" onClick={closeModal} aria-label="Close"><X size={18} /></button>
            <FacultyBadge faculty={active.faculty} />
            <h2>{active.name}</h2>
            <p style={{ fontSize: '0.92rem' }}>
              {FACULTIES.find((f) => f.id === active.faculty)?.blurb}
            </p>
            <div className="modal__meta">
              <span className="pill pill--mint"><Layers size={13} /> {active.level}</span>
              <span className="pill pill--outline"><Clock size={13} /> {active.duration}</span>
              <span className="pill pill--outline"><Building2 size={13} /> {FACULTIES.find((f) => f.id === active.faculty)?.short}</span>
            </div>
            <div className="modal__rows">
              <div className="modal__row"><span>Faculty</span><span>{FACULTIES.find((f) => f.id === active.faculty)?.name}</span></div>
              <div className="modal__row"><span>Duration</span><span>{active.duration} · Full-time</span></div>
              <div className="modal__row"><span>Mode</span><span>On-campus, Garhwa</span></div>
              <div className="modal__row">
                <span>Admissions</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Check size={14} color="var(--forest)" /> Open 2026–27</span>
              </div>
            </div>
            <div className="modal__actions">
              <Link to="/admissions" className="btn btn--dark btn--sm" onClick={closeModal}>Apply now <ArrowUpRight size={14} /></Link>
              <a href="https://bdsu.ac.in/wp-content/uploads/2026/09/BDSU-PROSPECTUS.pdf" target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                Prospectus
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
