import { Link } from 'react-router-dom'
import { Calendar, Phone } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { site } from '../../data/site'
import './CtaBanner.css'

export default function CtaBanner() {
  return (
    <section className="cta-band">
      <div className="glow glow--gold cta-band__glow" />
      <div className="container">
        <Reveal className="cta-band__inner">
          <span className="eyebrow eyebrow--center">Your Chair Is Waiting</span>
          <h2 className="cta-band__title">
            Ready for the <span className="gold-text">gold standard?</span>
          </h2>
          <p className="lead cta-band__sub">
            Book in under a minute. New clients welcome, walk-ins when available.
          </p>
          <div className="cta-band__actions">
            <Link to="/booking" className="btn btn--gold btn--lg">
              <Calendar size={18} /> Book Appointment
            </Link>
            <a href={`tel:${site.phone.tel}`} className="btn btn--ghost btn--lg">
              <Phone size={17} /> {site.phone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
