import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, FileText, ShieldCheck, Download } from 'lucide-react'
import { UNIVERSITY } from '../data/site'
import { DISCLOSURE, AICTE_EOA } from '../data/prospectus'
import { Reveal, SectionHead } from '../components/ui'

export default function Disclosure() {
  return (
    <>
      <section className="pros-hero">
        <div className="container">
          <Reveal>
            <div className="page-hero__crumb"><Link to="/">Home</Link> / Mandatory Public Self-Disclosure</div>
            <span className="eyebrow" style={{ marginTop: 16 }}>UGC Guidelines · Public Self-Disclosure</span>
            <h1>Open by design. <em>Accountable by default.</em></h1>
            <p className="lead" style={{ maxWidth: '62ch' }}>
              In line with UGC guidelines on public self-disclosure, Babu Dinesh Singh University publishes its
              institutional information, governance, academic programmes, student support and statutory disclosures here —
              as a structured, readable web page.
            </p>
            <div className="pros-hero__meta">
              <span className="pill pill--white"><ShieldCheck size={13} /> UGC-aligned disclosure</span>
              <span className="pill pill--white">Updated 2025–26</span>
              <span className="pill pill--white">AICTE EoA · {AICTE_EOA.reference}</span>
            </div>
            <div className="pros-hero__actions">
              <Link to="/prospectus" className="btn btn--dark">Explore the prospectus <ArrowUpRight size={15} /></Link>
              <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/public_disclosure.pdf" target="_blank" rel="noreferrer" className="btn btn--outline">
                <Download size={14} /> Original UGC format
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band band--white" style={{ paddingTop: 34 }}>
        <div className="container">
          <div className="doc-nav">
            {DISCLOSURE.map((g, i) => (
              <a key={g.title} href={`#g-${i}`}>{g.title}</a>
            ))}
            <a href="#aicte-eoa">AICTE EoA</a>
          </div>

          <div className="highlight-strip">
            <div className="highlight-card">
              <strong>41</strong>
              <span>Public disclosure items covered</span>
            </div>
            <div className="highlight-card">
              <strong>10</strong>
              <span>Council recognitions</span>
            </div>
            <div className="highlight-card">
              <strong>15</strong>
              <span>AICTE-approved programmes</span>
            </div>
            <div className="highlight-card">
              <strong>2023</strong>
              <span>Year of establishment</span>
            </div>
          </div>
        </div>
      </section>

      <div className="section band band--white" style={{ paddingTop: 30 }}>
        <div className="container">
          {DISCLOSURE.map((group, gi) => (
            <section className="disc-group pros-section" id={`g-${gi}`} key={group.title} style={{ marginTop: gi === 0 ? 0 : 40 }}>
              <Reveal>
                <div className="disc-group__head">
                  <span className="badge-num">{String(gi + 1).padStart(2, '0')}</span>
                  <h2 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)' }}>{group.title}</h2>
                </div>
                {group.note && <p className="disc-note" style={{ marginBottom: 12 }}>{group.note}</p>}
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
              </Reveal>
            </section>
          ))}

          <section className="disc-group pros-section" id="aicte-eoa" style={{ marginTop: 46 }}>
            <Reveal>
              <div className="disc-group__head">
                <span className="badge-num">{String(DISCLOSURE.length + 1).padStart(2, '0')}</span>
                <h2 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)' }}>AICTE Extension of Approval 2025–26</h2>
              </div>
              <div className="aicte-grid">
                <div className="eoa-facts">
                  <h3>Statutory approval</h3>
                  <div className="eoa-fact"><span>Authority</span><span>{AICTE_EOA.authority}</span></div>
                  <div className="eoa-fact"><span>Reference</span><span>{AICTE_EOA.reference}</span></div>
                  <div className="eoa-fact"><span>Date of approval</span><span>{AICTE_EOA.approvalDate}</span></div>
                  <div className="eoa-fact"><span>Permanent ID</span><span>{AICTE_EOA.permanentId}</span></div>
                  <div className="eoa-fact"><span>Institution type</span><span>{AICTE_EOA.institutionType}</span></div>
                  <div className="eoa-fact"><span>Address</span><span>{UNIVERSITY.address}</span></div>
                  <ul className="eoa-notes">
                    {AICTE_EOA.notes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                  <div style={{ marginTop: 18 }}>
                    <Link to="/prospectus#aicte" className="btn btn--outline btn--sm">Full programme list <ArrowUpRight size={14} /></Link>
                  </div>
                </div>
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
              </div>
            </Reveal>
          </section>

          <section className="disc-group" style={{ marginTop: 46 }}>
            <Reveal>
              <div className="docs-grid">
                <div className="docs-card">
                  <span className="pill pill--mint" style={{ marginBottom: 14 }}><FileText size={14} /> UGC Proforma</span>
                  <h3>UGC Proforma of Information — State Private Universities</h3>
                  <p style={{ fontSize: '0.86rem', marginBottom: 16 }}>
                    Institutional information submitted to UGC for state private universities, covering governance,
                    programmes, faculty and infrastructure.
                  </p>
                  <a href="https://bdsu.ac.in/wp-content/uploads/2025/08/UGC-Proforma-of-information-by-State-Private-Universities_compressed.pdf" target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                    Reference document <Download size={14} />
                  </a>
                </div>
                <div className="docs-card">
                  <span className="pill pill--saffron" style={{ marginBottom: 14 }}><Check size={14} /> Help desk</span>
                  <h3>Questions about a disclosure?</h3>
                  <p style={{ fontSize: '0.86rem', marginBottom: 16 }}>
                    The Registrar's office and the Central Public Information Officer can help with RTI requests,
                    governance records and statutory documents.
                  </p>
                  <Link to="/contact" className="btn btn--outline btn--sm">Contact directory <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </div>
    </>
  )
}
