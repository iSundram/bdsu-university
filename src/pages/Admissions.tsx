import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Plus, Download, GraduationCap, Wallet, FileText } from 'lucide-react'
import { ADMISSION_STEPS, FAQS, UNIVERSITY } from '../data/site'
import { AICTE_EOA } from '../data/prospectus'
import { Reveal, SectionHead } from '../components/ui'

export default function Admissions() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / Admissions</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>Admissions & Fees</span>
              <h1>Your next chapter <em>starts here.</em></h1>
              <p className="lead">
                Admissions are open for the 2026–27 academic session. Follow four simple steps to join the BDSU community
                in Garhwa.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26 }}>
                <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--dark">
                  Download Prospectus <Download size={16} />
                </a>
                <Link to="/academics" className="btn btn--ghost">Browse programmes <ArrowUpRight size={16} /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="steps">
            {ADMISSION_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="step-card" style={{ height: '100%' }}>
                  <span className="step-card__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="What you'll need"
            title={<>Documents & <em>eligibility.</em></>}
            copy="Keep these handy before you begin your application. Requirements can vary by programme — check the prospectus for specifics."
          />
          <div className="docs-grid">
            <Reveal className="docs-card">
              <span className="pill pill--mint" style={{ marginBottom: 16 }}><FileText size={14} /> Documents checklist</span>
              <h3>For your application</h3>
              <ul className="check-list">
                {[
                  'Class 10 and Class 12 marksheets & certificates',
                  'Entrance examination scorecard (where applicable)',
                  'Transfer certificate and migration certificate',
                  'Character certificate from the last institution',
                  'Category / caste certificate (if applicable)',
                  'Aadhaar card and passport-size photographs',
                  'Domicile certificate (for state quota, if applicable)',
                  'Medical fitness certificate for health programmes',
                ].map((d) => (
                  <li key={d}><Check size={15} /> {d}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="docs-card" delay={100}>
              <span className="pill pill--saffron" style={{ marginBottom: 16 }}><GraduationCap size={14} /> Admission channels</span>
              <h3>How to apply</h3>
              <ul className="check-list">
                {[
                  'Online application through the university admissions portal',
                  'Offline forms available at the university and constituent colleges',
                  'Direct admission for select programmes as per notification',
                  'Merit lists published programme-wise and category-wise',
                  'Counselling and document verification at the campus',
                  'Scholarship test — BDSU Merit Scholarship Test',
                ].map((d) => (
                  <li key={d}><Check size={15} /> {d}</li>
                ))}
              </ul>
              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer" className="btn btn--dark btn--sm">
                  Online Admission <ArrowUpRight size={14} />
                </a>
                <Link to="/notices" className="btn btn--ghost btn--sm">Admission notices</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band grain" style={{ background: 'var(--forest)' }}>
            <div>
              <span className="pill pill--saffron" style={{ marginBottom: 16 }}><Wallet size={14} /> Fees & Scholarships</span>
              <h2>Quality education, <em>within reach.</em></h2>
              <p>
                BDSU is committed to affordable, accessible education — with notified fee structures, waivers and merit
                scholarships. Current fee notifications and waiver details are published in the notices section.
              </p>
            </div>
            <div className="cta-band__actions">
              <Link to="/notices" className="btn btn--saffron">View fee notifications <ArrowUpRight size={16} /></Link>
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--ghost" style={{ borderColor: 'rgba(251,249,243,0.3)', color: 'var(--paper)' }}>
                Fee structure in prospectus
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Questions" title={<>Frequently asked <em>questions.</em></>} />
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`faq-item ${open === i ? 'is-open' : ''}`}>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                  {f.q} <Plus size={19} />
                </button>
                <div className="faq-item__body">
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pros-section" id="aicte">
        <div className="container">
          <SectionHead
            eyebrow="AICTE Extension of Approval"
            title={<>Approved intake, <em>2025–26.</em></>}
            copy={`${AICTE_EOA.authority} · ${AICTE_EOA.reference} · Approved on ${AICTE_EOA.approvalDate}.`}
          />
          <div className="aicte-grid">
            <Reveal>
              <div className="eoa-facts">
                <h3>Approval details</h3>
                <div className="eoa-fact"><span>Institution</span><span>{UNIVERSITY.name}</span></div>
                <div className="eoa-fact"><span>Type</span><span>{AICTE_EOA.institutionType}</span></div>
                <div className="eoa-fact"><span>Permanent ID</span><span>{AICTE_EOA.permanentId}</span></div>
                <div className="eoa-fact"><span>Application ID</span><span>{AICTE_EOA.applicationId}</span></div>
                <div className="eoa-fact"><span>Established</span><span>{AICTE_EOA.yearOfEstablishment}</span></div>
                <div className="eoa-fact"><span>Sponsoring body</span><span>{AICTE_EOA.society}</span></div>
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
      </section>
    </>
  )
}
