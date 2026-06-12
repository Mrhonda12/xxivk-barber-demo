import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Instagram,
  Facebook,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Check,
  CreditCard,
  Gift,
  Crown,
  PackageCheck,
} from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { navLinks, site } from '../../data/site'
import { serviceCategories } from '../../data/services'
import './Footer.css'

const comingSoon = [
  { icon: Crown, label: 'Loyalty Rewards' },
  { icon: Gift, label: 'Membership Plans' },
  { icon: CreditCard, label: 'Online Payments' },
  { icon: PackageCheck, label: 'Order Tracking' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <footer className="footer">
      {/* Newsletter band */}
      <div className="footer__news">
        <div className="container footer__news-inner">
          <div className="footer__news-copy">
            <span className="eyebrow">XXIVk Insider</span>
            <h3>
              Join the list — get <span className="gold-text">10% off</span> your
              first order
            </h3>
            <p>
              Early access to product drops, members-only offers, and grooming
              tips from our master barbers.
            </p>
          </div>
          <form className="footer__news-form" onSubmit={subscribe}>
            <input
              type="email"
              className="input"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
            />
            <button type="submit" className="btn btn--gold">
              {sent ? (
                <>
                  <Check size={16} /> Subscribed
                </>
              ) : (
                <>
                  <Send size={16} /> Subscribe
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <Logo />
          <p className="footer__blurb">
            {site.tagline}. Premium men&apos;s grooming &amp; beauty in the heart
            of Oxnard — precision cuts, classic shaves, and luxury color, all
            under one roof.
          </p>
          <div className="footer__social">
            <a href={site.social.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href={site.social.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href={site.social.google} target="_blank" rel="noreferrer noopener" aria-label="Google reviews">
              <Star size={18} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Explore</h4>
          <ul className="footer__links">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/booking">Book Appointment</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Services</h4>
          <ul className="footer__links">
            {serviceCategories.map((c) => (
              <li key={c.id}>
                <Link to="/services">{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Visit Us</h4>
          <ul className="footer__contact">
            <li>
              <MapPin size={16} />
              <a href={site.maps.directions} target="_blank" rel="noreferrer noopener">
                {site.address.street} {site.address.suite}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </a>
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <Clock size={16} />
              <span>
                Mon–Fri: 9AM–6PM
                <br />
                Sat: 9AM–5PM · Sun: Closed
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Coming soon strip */}
      <div className="container">
        <div className="footer__soon">
          <span className="footer__soon-label">Coming soon to XXIVk</span>
          <div className="footer__soon-items">
            {comingSoon.map(({ icon: Icon, label }) => (
              <span key={label} className="footer__soon-pill">
                <Icon size={14} /> {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="footer__legal">
            <a href="#">Privacy</a>
            <span>·</span>
            <a href="#">Terms</a>
            <span>·</span>
            <span>Crafted in Ventura County</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
