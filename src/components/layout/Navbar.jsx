import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu,
  X,
  ShoppingBag,
  Heart,
  Phone,
  Clock,
  Calendar,
  MapPin,
} from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { navLinks, site } from '../../data/site'
import { useCart } from '../../context/CartContext.jsx'
import { useWishlist } from '../../context/WishlistContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { count, openCart } = useCart()
  const wishlist = useWishlist()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on navigation
  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      {/* Slim top bar */}
      <div className="nav__topbar">
        <div className="container nav__topbar-inner">
          <a href={`tel:${site.phone.tel}`} className="nav__top-link">
            <Phone size={13} /> {site.phone.display}
          </a>
          <span className="nav__promo shimmer">★ {site.tagline} ★</span>
          <span className="nav__top-link nav__hours">
            <Clock size={13} /> Mon–Fri 9–6 · Sat 9–5
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="nav__bar">
        <div className="container nav__bar-inner">
          <Logo />

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              className="nav__icon-btn"
              aria-label={`Wishlist, ${wishlist.count} items`}
              onClick={() => navigate('/shop?view=wishlist')}
            >
              <Heart size={20} />
              {wishlist.count > 0 && (
                <span className="nav__badge">{wishlist.count}</span>
              )}
            </button>

            <button
              className="nav__icon-btn"
              aria-label={`Open cart, ${count} items`}
              onClick={openCart}
            >
              <ShoppingBag size={20} />
              {count > 0 && <span className="nav__badge">{count}</span>}
            </button>

            <Link to="/booking" className="btn btn--gold btn--sm nav__book">
              <Calendar size={15} /> Book Now
            </Link>

            <button
              className="nav__burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="nav__mobile-links">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.05 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `nav__mobile-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <Link to="/booking" className="btn btn--gold btn--lg btn--block">
              <Calendar size={18} /> Book Appointment
            </Link>

            <div className="nav__mobile-info">
              <a href={`tel:${site.phone.tel}`}>
                <Phone size={15} /> {site.phone.display}
              </a>
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noreferrer noopener"
              >
                <MapPin size={15} /> {site.address.street}, {site.address.city}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
