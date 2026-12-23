import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Landmark, ScrollText, ShieldCheck, Download, Check } from 'lucide-react'
import { UNIVERSITY, LEADERSHIP, APPROVALS } from '../data/site'
import {
  PROSPECTUS_MESSAGES,
  PROSPECTUS_FEATURES,
  CONSTITUENT_UNITS,
  PROSPECTUS_HIGHLIGHTS,
  DISCLOSURE,
} from '../data/prospectus'
import { Reveal, SectionHead } from '../components/ui'

function DisclosureExplorer() {
  const [active, setActive] = useState(0)
  const group = DISCLOSURE[active]
  return (
    <div className="disclosure-explorer">
      <div className="disclosure-tabs">
        {DISCLOSURE.map((g, i) => (
          <button
            key={g.title}
            className={`disclosure-tab ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {g.title}
          </button>
        ))}
      </div>
      <div className="disclosure-panel">
        <div className="disc-group__head">
          <span className="badge-num">{String(active + 1).padStart(2, '0')}</span>
          <h3 style={{ margin: 0 }}>{group.title}</h3>
        </div>
        {group.note && <p className="disc-note" style={{ marginBottom: 10 }}>{group.note}</p>}
        <div className="disc-table-wrap">
          <table className="disc-table">
            <tbody>
              {group.items.map((item) => (
                <tr key={item.label}>
                  <td>{item.label}</td>
                  <td>
                    {item.to ? (
                      <Link to={item.to} className="disc-link">View <ArrowUpRight size={12} /></Link>
                    ) : item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer" className="disc-link">View <ArrowUpRight size={12} /></a>
                    ) : item.status === 'N/A' ? (
                      <span className="disc-na">N/A</span>
                    ) : (
                      <span className="disc-value">{item.value}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="disc-note" style={{ marginTop: 14 }}>
          Published in line with UGC guidelines on public self-disclosure.{' '}
          <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/public_disclosure.pdf" target="_blank" rel="noreferrer">
            View UGC format (PDF)
          </a>
        </p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / About</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>About BDSU</span>
              <h1>Your path to knowledge, <em>power & progress.</em></h1>
              <p className="lead">
                Babu Dinesh Singh University came into existence on 17 February 2023 after notification by the Government of
                Jharkhand, under the Babu Dinesh Singh University Act, 2022 (Jharkhand Act No. 06, 2023).
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-copy">
              <span className="eyebrow">Our Story</span>
              <h2 style={{ margin: '16px 0 22px' }}>A university built for <em>Jharkhand's tomorrow.</em></h2>
              <p className="lead">
                BDSU, Garhwa, serves as a hub for Medicine, Dental, Pharmacy, Nursing, Paramedical, Homoeopathy, Law,
                Engineering and Education colleges across the region.
              </p>
              <p>
                Established by the Vananchal Educational and Welfare Trust, the university is destined to educate students at
                undergraduate, postgraduate and doctoral levels to perform challenging engineering, medical, legal and
                managerial roles — in India in general and Jharkhand in particular.
              </p>
              <p>
                We provide research and development facilities for Ph.D., D.Sc. and D.Litt. programmes, alongside
                multidisciplinary education and research. Our aim is to develop a premier university of repute with
                international-level capabilities in technology, education, research and innovation.
              </p>
              <div className="about-photo">
                <img src="/assets/campus-admin.jpg" alt="BDSU administrative block" loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="about-facts">
                {PROSPECTUS_HIGHLIGHTS.map((h) => (
                  <div className="about-fact" key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>
                ))}
                <div className="about-fact"><strong>Jharkhand</strong><span>Act No. 06, 2023</span></div>
                <div className="about-fact"><strong>Garhwa</strong><span>822114 · Jharkhand</span></div>
              </div>
              <div className="card" style={{ padding: 26, marginTop: 16 }}>
                <span className="eyebrow">Vananchal Educational & Welfare Trust</span>
                <p style={{ marginTop: 14, fontSize: '0.9rem' }}>
                  Alongside the university, the Trust works for the welfare of needy and deprived communities in the
                  locality — supporting marriages, blanket distribution, medical assistance and more.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Purpose"
            title={<>Our mission & <em>our vision.</em></>}
            copy="Values that shape every classroom, every laboratory and every graduate who leaves our campus."
          />
          <div className="mv-grid">
            <Reveal className="mv-card mv-card--mission">
              <span className="pill pill--saffron">Our Mission</span>
              <h3>Nurture learners who make a meaningful impact on society.</h3>
              <p>
                To develop the competencies of students with good value systems to face the challenges of a changing world
                and fulfil the dream of Atmanirbhar Bharat.
              </p>
              <ul className="mv-list">
                <li>Equity, access and excellence in higher and professional education.</li>
                <li>Global citizens and leaders rooted in love, empathy, discipline and respect.</li>
                <li>Physically, mentally and spiritually balanced citizens with integrity.</li>
                <li>Research, innovation and entrepreneurship that serve the region.</li>
              </ul>
            </Reveal>
            <Reveal className="mv-card" delay={120}>
              <span className="pill pill--mint">Our Vision</span>
              <h3>A premier university with international-level capabilities.</h3>
              <p>
                To develop BDSU as a university of repute for effective teaching and learning, and for state-of-the-art research
                potential in emerging areas — beneficial for students and researchers alike.
              </p>
              <ul className="mv-list">
                <li>Undergraduate to doctoral pathways in engineering, health, law and management.</li>
                <li>Excellent research facilities for Ph.D., D.Sc. and D.Litt. programmes.</li>
                <li>Multidisciplinary education and research that responds to real needs.</li>
                <li>A culture of continuous learning that crosses borders.</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Leadership"
            title={<>Guided by <em>experience.</em></>}
            copy="The administration and academic leaders steering Babu Dinesh Singh University."
          />
          <div className="leader-grid">
            {LEADERSHIP.map((l, i) => (
              <Reveal key={l.name} delay={i * 60}>
                <div className="leader-card" style={{ height: '100%' }}>
                  <span className="leader-card__avatar">{l.name.split(' ').filter((w) => !w.startsWith('(') && w.length > 1).slice(-1)[0]?.[0] ?? 'B'}</span>
                  <small>{l.role}</small>
                  <strong>{l.name}</strong>
                  {l.note && <p>{l.note}</p>}
                  {'email' in l && l.email && (
                    <a href={`mailto:${l.email}`}>{l.email}</a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Words of wisdom"
            title={<>Messages from <em>the leadership.</em></>}
            copy="Our leaders share their vision for BDSU and invite you to be part of the journey."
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
      </section>

      <section className="section section--paper pros-section" id="prospectus">
        <div className="container">
          <SectionHead
            eyebrow="Prospectus 2026–27"
            title={<>The prospectus, <em>decoded.</em></>}
            copy="Everything from our printed prospectus — the BDSU advantage and our constituent colleges — now part of the website."
            aside={
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                <Download size={14} /> Print edition PDF
              </a>
            }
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

          <div className="section-head" style={{ marginTop: 56, marginBottom: 26 }}>
            <Reveal className="section-head__copy">
              <span className="eyebrow">Constituent units</span>
              <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)' }}>Colleges & <em>faculties.</em></h2>
            </Reveal>
          </div>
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
      </section>

      <section className="section pros-section" id="disclosure">
        <div className="container">
          <SectionHead
            eyebrow="Governance"
            title={<>Mandatory Public <em>Self-Disclosure.</em></>}
            copy="In line with UGC guidelines, our institutional information, governance, academics and student support are published in the open — browse it by section."
            aside={
              <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/public_disclosure.pdf" target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                <Download size={14} /> Original UGC format
              </a>
            }
          />
          <DisclosureExplorer />

          <div className="docs-grid" style={{ marginTop: 18 }}>
            <div className="docs-card">
              <span className="pill pill--mint" style={{ marginBottom: 14 }}><Landmark size={14} /> Government of Jharkhand</span>
              <h3>Babu Dinesh Singh University Act, 2022</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Notified in the Jharkhand Gazette vide No. 94, Ranchi, passed by the Jharkhand Assembly and assented to by the
                Hon'ble Governor on 14 February 2023 (Jharkhand Act No. 06, 2023).
              </p>
            </div>
            <div className="docs-card">
              <span className="pill pill--saffron" style={{ marginBottom: 14 }}><ScrollText size={14} /> Recognitions</span>
              <h3>Approvals & statutory councils</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {APPROVALS.map((a) => (
                  <span key={a.name} className="pill pill--outline" style={{ fontSize: '0.62rem' }}>{a.name}</span>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <Link to="/admissions#aicte" className="link-arrow">AICTE approved intake <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
            <Link to="/academics" className="btn btn--dark btn--sm">Explore 76 programmes <ArrowUpRight size={14} /></Link>
            <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/UGC-Proforma-of-information-by-State-Private-Universities_compressed.pdf" target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
              <ShieldCheck size={14} /> UGC Proforma
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
