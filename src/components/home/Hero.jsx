import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight, ChevronDown } from 'lucide-react'
import StarRating from '../ui/StarRating.jsx'
import { site } from '../../data/site'
import { reviewSummary } from '../../data/reviews'
import './Hero.css'

const HERO_IMG =
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=80'

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 },
  }),
}

export default function Hero() {
  const [imgOk, setImgOk] = useState(true)

  return (
    <section className="hero">
      <div className="hero__bg">
        {imgOk && (
          <img
            src={HERO_IMG}
            alt=""
            aria-hidden="true"
            onError={() => setImgOk(false)}
          />
        )}
        <div className="hero__scrim" />
      </div>
      <div className="glow glow--gold hero__glow" />

      <div className="container hero__inner">
        <motion.span className="eyebrow" variants={fade} initial="hidden" animate="show" custom={0}>
          Barber &amp; Beauty Studio · Oxnard, CA
        </motion.span>

        <motion.h1 className="hero__title" variants={fade} initial="hidden" animate="show" custom={1}>
          The Gold Standard
          <br />
          <span className="gold-text">in Grooming</span>
        </motion.h1>

        <motion.p className="hero__sub lead" variants={fade} initial="hidden" animate="show" custom={2}>
          Master barbers, classic hot-towel shaves, and luxury color — crafted in
          a black-and-gold studio built for the modern gentleman and the women who
          demand the very best.
        </motion.p>

        <motion.div className="hero__cta" variants={fade} initial="hidden" animate="show" custom={3}>
          <Link to="/booking" className="btn btn--gold btn--lg">
            <Calendar size={18} /> Book Your Experience
          </Link>
          <Link to="/services" className="btn btn--ghost btn--lg">
            Explore Services <ArrowRight size={17} />
          </Link>
        </motion.div>

        <motion.div className="hero__trust" variants={fade} initial="hidden" animate="show" custom={4}>
          <StarRating rating={reviewSummary.rating} size={18} />
          <span>
            <strong>{reviewSummary.rating}</strong> · {reviewSummary.count}+{' '}
            {reviewSummary.platform} reviews
          </span>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        className="hero__stats"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container hero__stats-inner">
          {site.stats.map((s) => (
            <div className="hero__stat" key={s.label}>
              <span className="hero__stat-value gold-text">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <a href="#featured-services" className="hero__scroll" aria-label="Scroll to content">
        <ChevronDown size={22} />
      </a>
    </section>
  )
}
