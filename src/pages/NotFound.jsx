import { Link } from 'react-router-dom'
import { Home, Calendar } from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="section" style={{ paddingTop: 'clamp(160px, 22vh, 240px)' }}>
        <div className="container text-center">
          <span className="eyebrow eyebrow--center">Lost the trail</span>
          <h1 style={{ fontSize: 'clamp(4rem, 16vw, 9rem)', lineHeight: 1 }}>
            <span className="gold-text">404</span>
          </h1>
          <p className="lead center-x" style={{ margin: '1rem auto 2rem' }}>
            This page took an unscheduled day off. Let&apos;s get you back to
            something sharp.
          </p>
          <div className="flex flex-center gap wrap">
            <Link to="/" className="btn btn--gold btn--lg">
              <Home size={18} /> Back Home
            </Link>
            <Link to="/booking" className="btn btn--outline btn--lg">
              <Calendar size={18} /> Book a Cut
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
