import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <span className="eyebrow eyebrow--plain">Page not found</span>
        <h1>404</h1>
        <p>This page seems to have graduated. Let's get you back to somewhere useful.</p>
        <Link to="/" className="btn btn--dark">Back to home <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  )
}
