import { Link } from 'react-router-dom'
import { ArrowUpRight, Landmark, ScrollText, ShieldCheck } from 'lucide-react'
import { UNIVERSITY, LEADERSHIP, APPROVALS } from '../data/site'
import { Reveal, SectionHead } from '../components/ui'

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
                <div className="about-fact"><strong>2023</strong><span>Established · 17 Feb 2023</span></div>
                <div className="about-fact"><strong>16</strong><span>Faculties & Schools</span></div>
                <div className="about-fact"><strong>70+</strong><span>Academic Programmes</span></div>
                <div className="about-fact"><strong>10</strong><span>Council Recognitions</span></div>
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
            eyebrow="Statutory Framework"
            title={<>Built on <em>transparency.</em></>}
            copy="Energy and governance grounded in the Act, statutes and ordinances of the university."
          />
          <div className="docs-grid">
            <Reveal className="docs-card">
              <span className="pill pill--mint" style={{ marginBottom: 16 }}><Landmark size={14} /> Government of Jharkhand</span>
              <h3>Babu Dinesh Singh University Act, 2022</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Notified in the Jharkhand Gazette vide No. 94, Ranchi, passed by the Jharkhand Assembly and assented to by the
                Hon'ble Governor on 14 February 2023 (Jharkhand Act No. 06, 2023).
              </p>
              <div style={{ marginTop: 20 }}>
                <Link to="/notices" className="link-arrow">Read official notices <ArrowUpRight size={14} /></Link>
              </div>
            </Reveal>
            <Reveal className="docs-card" delay={100}>
              <span className="pill pill--saffron" style={{ marginBottom: 16 }}><ScrollText size={14} /> Approvals</span>
              <h3>Recognitions & approvals</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 16 }}>
                Programmes are aligned with the relevant statutory councils and regulatory bodies.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {APPROVALS.map((a) => (
                  <span key={a.name} className="pill pill--outline" style={{ fontSize: '0.64rem' }}>{a.name}</span>
                ))}
              </div>
            </Reveal>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 26 }}>
            <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/public_disclosure.pdf" target="_blank" rel="noreferrer" className="btn btn--dark">
              Mandatory Public Self-Disclosure <ArrowUpRight size={16} />
            </a>
            <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--ghost">
              Download Prospectus <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
