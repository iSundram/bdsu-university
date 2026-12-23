import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, Download, Check, MapPin } from 'lucide-react'
import { UNIVERSITY, FACULTIES, PROGRAMS, APPROVALS } from '../data/site'
import {
  AICTE_EOA,
  CONSTITUENT_UNITS,
  PROSPECTUS_FEATURES,
  INFRASTRUCTURE,
  PLACEMENT_MODULES,
  RECRUITER_LOGOS,
  PROSPECTUS_MESSAGES,
  PROSPECTUS_HIGHLIGHTS,
} from '../data/prospectus'
import { Reveal, SectionHead } from '../components/ui'

const NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'messages', label: 'Messages' },
  { id: 'why', label: 'Why BDSU' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'approvals', label: 'Approvals' },
  { id: 'aicte', label: 'AICTE EoA' },
  { id: 'campus', label: 'Campus' },
  { id: 'placement', label: 'Placement' },
]

export default function Prospectus() {
  const [q, setQ] = useState('')
  const [fac, setFac] = useState('all')
  const [limit, setLimit] = useState(12)
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    return PROGRAMS.filter((p) => {
      if (fac !== 'all' && p.faculty !== fac) return false
      if (s && !p.name.toLowerCase().includes(s)) return false
      return true
    })
  }, [q, fac])

  return (
    <>
      <section className="pros-hero">
        <div className="container">
          <Reveal>
            <div className="page-hero__crumb"><Link to="/">Home</Link> / Prospectus</div>
            <span className="eyebrow" style={{ marginTop: 16 }}>Prospectus 2026–27</span>
            <h1>The whole university, <em>in one place.</em></h1>
            <p className="lead" style={{ maxWidth: '60ch' }}>
              Everything you need to know about Babu Dinesh Singh University — programmes, constituent colleges, approvals,
              campus life, training and placement — converted from our printed prospectus into a living web edition.
            </p>
            <div className="pros-hero__meta">
              <span className="pill pill--white"><MapPin size={13} /> Garhwa, Jharkhand</span>
              <span className="pill pill--white">Estd. 2023</span>
              <span className="pill pill--white">Jharkhand Act No. 06, 2023</span>
              <span className="pill pill--white">UGC-aligned · AICTE approved</span>
            </div>
            <div className="pros-hero__actions">
              <Link to="/admissions" className="btn btn--dark">Apply Now <ArrowUpRight size={15} /></Link>
              <Link to="/academics" className="btn btn--outline">Explore programmes</Link>
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--outline">
                <Download size={14} /> Print edition PDF
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band band--white" style={{ paddingTop: 34 }}>
        <div className="container">
          <div className="doc-nav">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>{n.label}</a>
            ))}
          </div>

          <div className="highlight-strip">
            {PROSPECTUS_HIGHLIGHTS.map((h) => (
              <div className="highlight-card" key={h.label}>
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section band band--white pros-section" id="overview" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="pros-two">
            <Reveal className="pros-copy">
              <span className="eyebrow">About the university</span>
              <h2 style={{ margin: '14px 0 20px' }}>Your future <em>starts here.</em></h2>
              <p className="lead">
                Babu Dinesh Singh University, Garhwa, serves as the hub for Medicine, Dental, Pharmacy, Nursing,
                Paramedical, Homoeopathy, Law, Engineering and Education colleges across Jharkhand.
              </p>
              <p>
                Established on 17 February 2023 under the Babu Dinesh Singh University Act, 2022 (Jharkhand Act No. 06,
                2023), BDSU was founded by the Vananchal Educational and Welfare Trust to make quality higher education
                accessible to the youth of the region.
              </p>
              <p>
                The university offers undergraduate, postgraduate and doctoral pathways, with research and development
                facilities for Ph.D., D.Sc. and D.Litt. programmes. Our mission is to nurture a community of learners who
                make a meaningful impact on society through research, leadership and community engagement.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
                <Link to="/about" className="btn btn--outline btn--sm">About BDSU <ArrowUpRight size={14} /></Link>
                <Link to="/admissions" className="btn btn--outline btn--sm">Admission process</Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <figure className="pros-photo-card">
                <img src="/assets/campus-wide.jpg" alt="BDSU campus in Garhwa" loading="lazy" />
                <figcaption>Babu Dinesh Singh University, Farathiya, Garhwa — Jharkhand 822114</figcaption>
              </figure>
              <div className="mv-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 14 }}>
                <div className="pros-photo-card" style={{ padding: 20 }}>
                  <span className="pill pill--mint">Vision</span>
                  <p style={{ fontSize: '0.82rem', marginTop: 10 }}>
                    A premier university with international-level capabilities in technology, education, research and innovation.
                  </p>
                </div>
                <div className="pros-photo-card" style={{ padding: 20 }}>
                  <span className="pill pill--saffron">Mission</span>
                  <p style={{ fontSize: '0.82rem', marginTop: 10 }}>
                    Nurture learners who make a meaningful impact on society — with equity, access and excellence.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="section band band--soft pros-section" id="messages" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Words of wisdom"
            title={<>Messages from <em>the leadership.</em></>}
            copy="Our leaders share their vision for Babu Dinesh Singh University and invite you to join the journey."
          />
          <div className="msg-grid">
            {PROSPECTUS_MESSAGES.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <div className="msg-card">
                  <blockquote>“{m.quote}”</blockquote>
                  <p>{m.text}</p>
                  <div className="msg-card__person">
                    <strong>{m.name}</strong>
                    <small>{m.role}</small>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section band band--white pros-section" id="why" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Why BDSU"
            title={<>Experience our <em>career-defining advantage.</em></>}
            copy="Twelve reasons students across Jharkhand choose Babu Dinesh Singh University."
          />
          <div className="mini-feature-grid">
            {PROSPECTUS_FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={Math.min(i * 30, 180)}>
                <div className="mini-feature" style={{ height: '100%' }}>
                  <div className="mini-feature__inner">
                    <span className="badge-num" style={{ marginBottom: 14 }}>{String(i + 1).padStart(2, '0')}</span>
                    <h4>{f.title}</h4>
                    <p>{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section band band--white pros-section" id="colleges" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Constituent units"
            title={<>Colleges & <em>faculties.</em></>}
            copy="A network of constituent colleges and professional faculties serving Garhwa and the wider region."
          />
          <div className="college-grid">
            {CONSTITUENT_UNITS.map((c, i) => (
              <Reveal key={c.name} delay={Math.min(i * 50, 200)}>
                <div className={`college-card college-card--${c.tone}`} style={{ height: '100%' }}>
                  <span className="pill pill--white" style={{ alignSelf: 'flex-start' }}>{c.tag}</span>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  <div className="college-progs">
                    {c.programmes.map((p) => <span key={p}>{p}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section band band--soft pros-section" id="programmes" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Courses & programmes offered"
            title={<>76 programmes, <em>one directory.</em></>}
            copy="Every programme in the prospectus — searchable, filterable and online."
            aside={<Link to="/academics" className="btn btn--outline">Open explorer <ArrowUpRight size={15} /></Link>}
          />
          <div className="dir-toolbar">
            <div className="search-box">
              <Search size={16} />
              <input value={q} onChange={(e) => { setQ(e.target.value); setLimit(12) }} placeholder="Search programmes…" aria-label="Search programmes" />
            </div>
            <div className="filter-list">
              <button className={`filter-pill ${fac === 'all' ? 'is-active' : ''}`} onClick={() => { setFac('all'); setLimit(12) }}>All</button>
              {FACULTIES.map((f) => (
                <button key={f.id} className={`filter-pill ${fac === f.id ? 'is-active' : ''}`} onClick={() => { setFac(f.id); setLimit(12) }}>
                  {f.short}
                </button>
              ))}
            </div>
          </div>
          <div className="explorer__count" style={{ marginBottom: 12 }}>
            Showing <b>{Math.min(limit, rows.length)}</b> of <b>{rows.length}</b> programmes
          </div>
          <div className="pros-table-wrap">
            <table className="pros-table">
              <thead>
                <tr><th>Programme</th><th>Level</th><th>Duration</th><th>Faculty</th></tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((p) => {
                  const f = FACULTIES.find((x) => x.id === p.faculty)
                  return (
                    <tr key={p.name}>
                      <td className="t-name">{p.name}</td>
                      <td><span className="pill pill--level" data-level={p.level}>{p.level}</span></td>
                      <td className="t-muted">{p.duration}</td>
                      <td className="t-muted">{f?.short}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {limit < rows.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
              <button className="btn btn--outline" onClick={() => setLimit((n) => n + 24)}>
                Show more programmes ({rows.length - limit} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="section band band--white pros-section" id="approvals" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Approval & recognition"
            title={<>Recognised by <em>India's councils.</em></>}
            copy="Programmes at BDSU are aligned with the statutory councils and regulatory bodies of higher and professional education."
          />
          <div className="council-grid">
            {APPROVALS.map((a, i) => (
              <Reveal key={a.name} delay={Math.min(i * 40, 200)}>
                <div style={{ background: '#fff', borderRadius: 18, padding: '22px 16px', textAlign: 'center', boxShadow: 'var(--shadow-card)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <img src={a.src} alt={a.name} loading="lazy" style={{ height: 56, width: 'auto', maxWidth: 100, objectFit: 'contain' }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--ink-soft)' }}>{a.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section band band--soft pros-section" id="aicte" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="AICTE Extension of Approval"
            title={<>AICTE approved intake, <em>2025–26.</em></>}
            copy={`${AICTE_EOA.authority} · ${AICTE_EOA.reference} · Approved on ${AICTE_EOA.approvalDate}.`}
          />
          <div className="aicte-grid">
            <Reveal>
              <div className="eoa-facts">
                <h3>Approval details</h3>
                <div className="eoa-fact"><span>Institution</span><span>{UNIVERSITY.name}</span></div>
                <div className="eoa-fact"><span>Institution type</span><span>{AICTE_EOA.institutionType}</span></div>
                <div className="eoa-fact"><span>Permanent ID</span><span>{AICTE_EOA.permanentId}</span></div>
                <div className="eoa-fact"><span>Application ID</span><span>{AICTE_EOA.applicationId}</span></div>
                <div className="eoa-fact"><span>Region</span><span>{AICTE_EOA.region}</span></div>
                <div className="eoa-fact"><span>Established</span><span>{AICTE_EOA.yearOfEstablishment}</span></div>
                <div className="eoa-fact"><span>Sponsoring body</span><span>{AICTE_EOA.society}</span></div>
                <div className="eoa-fact"><span>Address</span><span>{AICTE_EOA.address}</span></div>
                <ul className="eoa-notes">
                  {AICTE_EOA.notes.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="pros-table-wrap">
                <table className="pros-table">
                  <thead>
                    <tr><th>Programme</th><th>Level</th><th className="t-center">Intake 2025–26</th></tr>
                  </thead>
                  <tbody>
                    {AICTE_EOA.intake.map((r) => (
                      <tr key={r.level + r.programme}>
                        <td className="t-name">{r.programme}</td>
                        <td><span className="pill pill--level" data-level={r.level}>{r.level}</span></td>
                        <td className="t-center"><b>{r.intake}</b></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="section band band--white pros-section" id="campus" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Campus at a glance"
            title={<>Infrastructure & <em>facilities.</em></>}
            copy="A green, connected campus with the facilities students need for academic and personal growth."
          />
          <div className="mini-feature-grid">
            {INFRASTRUCTURE.map((f, i) => (
              <Reveal key={f.name} delay={Math.min(i * 40, 200)}>
                <div className={`college-card college-card--${f.tone}`} style={{ minHeight: 150, padding: 22, height: '100%' }}>
                  <h3 style={{ fontSize: '1.05rem' }}>{f.name}</h3>
                  <p style={{ fontSize: '0.78rem' }}>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mini-feature-grid" style={{ marginTop: 16 }}>
            {[
              { src: '/assets/campus-admin.jpg', cap: 'Administrative Block' },
              { src: '/assets/campus-ground.jpg', cap: 'Lush green campus' },
              { src: '/assets/event-1.jpg', cap: 'Campus festivals' },
              { src: '/assets/event-3.jpg', cap: '5,000+ saplings planted' },
            ].map((g, i) => (
              <Reveal key={g.src} delay={i * 60}>
                <figure className="pros-photo-card" style={{ height: '100%' }}>
                  <img src={g.src} alt={g.cap} loading="lazy" style={{ aspectRatio: '4/3' }} />
                  <figcaption>{g.cap}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section band band--soft pros-section" id="placement" style={{ paddingTop: 56 }}>
        <div className="container">
          <SectionHead
            eyebrow="Training & placement"
            title={<>A cutting-edge <em>learning ecosystem.</em></>}
            copy="The Training & Placement Cell builds employability skills from the first year, with modules that prepare students for interviews and industry."
          />
          <div className="pros-two">
            <Reveal>
              <div className="msg-card">
                <span className="pill pill--mint" style={{ alignSelf: 'flex-start' }}>Training modules delivered</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {PLACEMENT_MODULES.map((m) => (
                    <span key={m} className="pill pill--white"><Check size={12} /> {m}</span>
                  ))}
                </div>
                <p style={{ marginTop: 8 }}>
                  Alongside the placement cell, the university runs a Counselling & Guidance Cell and an incubation centre
                  for entrepreneurship, helping students explore careers and build ventures.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="msg-card">
                <span className="eyebrow">Industry connections</span>
                <h3 style={{ fontSize: '1.4rem' }}>Recruiters & partners</h3>
                <p>Students benefit from internships, industry visits and placement drives with leading companies.</p>
                <div className="recruiter-row">
                  {RECRUITER_LOGOS.map((r) => (
                    <span key={r} className="recruiter-chip">{r}</span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                  <Link to="/campus" className="btn btn--outline btn--sm">Campus & placement <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <div className="cta-wrap">
              <div className="cta-card">
                <span className="eyebrow">Ready to join?</span>
                <h2>Let’s build your <em>next chapter.</em></h2>
                <p>Admissions are open for 2026–27. Our team is here to help you choose the right programme.</p>
                <div className="cta-card__actions">
                  <Link to="/admissions" className="btn btn--dark">Apply Now <ArrowUpRight size={15} /></Link>
                  <Link to="/contact" className="btn btn--outline">Talk to admissions</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
