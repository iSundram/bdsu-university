import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight, Building2 } from 'lucide-react'
import { UNIVERSITY, DIRECTORY } from '../data/site'
import { Reveal, SectionHead } from '../components/ui'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', programme: '', message: '' })
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Admission enquiry — ${form.name || 'Website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProgramme of interest: ${form.programme || 'Not specified'}\n\n${form.message}`
    )
    window.location.href = `mailto:${UNIVERSITY.emails[0]}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / Contact</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>Get in Touch</span>
              <h1>We would love <em>to hear from you.</em></h1>
              <p className="lead">
                Questions about admissions, programmes, fees or campus life? Reach out and our team will help you find the
                answer.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div className="contact-cards">
                <div className="contact-card">
                  <span className="contact-card__icon"><MapPin size={19} /></span>
                  <div>
                    <h4>Visit the campus</h4>
                    <p>{UNIVERSITY.address}</p>
                    <p style={{ color: 'var(--muted)' }}>{UNIVERSITY.name}</p>
                  </div>
                </div>
                <div className="contact-card">
                  <span className="contact-card__icon"><Phone size={19} /></span>
                  <div>
                    <h4>Call us</h4>
                    {UNIVERSITY.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
                    ))}
                  </div>
                </div>
                <div className="contact-card">
                  <span className="contact-card__icon"><Mail size={19} /></span>
                  <div>
                    <h4>Email us</h4>
                    {UNIVERSITY.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`}>{e}</a>
                    ))}
                  </div>
                </div>
                <div className="contact-card">
                  <span className="contact-card__icon"><Clock size={19} /></span>
                  <div>
                    <h4>Office hours</h4>
                    <p>Monday – Saturday · 10:00 AM – 5:00 PM</p>
                    <p style={{ color: 'var(--muted)' }}>Admissions help desk</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form className="form-card" onSubmit={submit}>
                <span className="eyebrow">Admission Enquiry</span>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', margin: '12px 0 22px' }}>Send us a message</h2>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">Full name</label>
                    <input id="c-name" required value={form.name} onChange={set('name')} placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Email</label>
                    <input id="c-email" type="email" required value={form.email} onChange={set('email')} placeholder="you@email.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">Phone</label>
                    <input id="c-phone" value={form.phone} onChange={set('phone')} placeholder="+91" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-prog">Programme of interest</label>
                    <select id="c-prog" value={form.programme} onChange={set('programme')}>
                      <option value="">Select a programme</option>
                      <option>B.Tech. (Engineering & Technology)</option>
                      <option>B.Pharm / D.Pharm</option>
                      <option>BDS / MDS</option>
                      <option>BHMS / MD (Hom.)</option>
                      <option>B.Sc. Nursing / GNM / ANM</option>
                      <option>BCA / MCA</option>
                      <option>BBA / MBA</option>
                      <option>Law (LLB / BA LLB / BBA LLB)</option>
                      <option>Science (UG / PG)</option>
                      <option>Arts / Commerce / Library Science</option>
                      <option>B.Ed. / D.El.Ed.</option>
                      <option>B.Sc. (Hons.) Agriculture</option>
                      <option>Paramedical programmes</option>
                      <option>Other / Not sure yet</option>
                    </select>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="c-msg">Your question</label>
                    <textarea id="c-msg" required value={form.message} onChange={set('message')} placeholder="Tell us how we can help…" />
                  </div>
                </div>
                <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
                  <button type="submit" className="btn btn--dark">
                    Send message <Send size={15} />
                  </button>
                  {sent && <span style={{ fontSize: '0.8rem', color: 'var(--forest)', fontWeight: 600 }}>Opening your email app…</span>}
                </div>
                <p className="form-note">
                  This opens your email app with the message addressed to {UNIVERSITY.emails[0]}. You can also call us directly.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Help Desk"
            title={<>Contact <em>directory.</em></>}
            copy="Reach the right office directly — administration, admissions, examinations, finance and deans."
          />
          <div className="directory-wrap">
            <table className="directory-table">
              <thead>
                <tr><th>Name</th><th>Designation</th><th>Email</th></tr>
              </thead>
              <tbody>
                {DIRECTORY.map((d) => (
                  <tr key={d.name + d.role}>
                    <td>{d.name}</td>
                    <td>{d.role}</td>
                    <td><a href={`mailto:${d.email}`}>{d.email}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <a href="https://bdsu.ac.in/" target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
              <Building2 size={15} /> Constituent colleges
            </a>
            <Link to="/notices" className="link-arrow" style={{ alignSelf: 'center' }}>
              Official notices <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="map-frame">
            <iframe
              title="Babu Dinesh Singh University, Garhwa — map"
              src="https://maps.google.com/maps?q=Babu%20Dinesh%20Singh%20University%20Garhwa&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
