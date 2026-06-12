import { Link } from 'react-router-dom'
import {
  Scissors,
  Sparkles,
  Palette,
  Wand2,
  Flame,
  Crown,
  Clock,
  ArrowUpRight,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { featuredServices } from '../../data/services'
import './FeaturedServices.css'

const ICONS = { Scissors, Sparkles, Palette, Wand2, Flame, Crown }

export default function FeaturedServices() {
  return (
    <section className="section" id="featured-services">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title="Signature"
          titleGold="Services"
          subtitle="A full menu of barbering and beauty — every service finished to the XXIVk standard."
        />

        <div className="fserv__grid">
          {featuredServices.map((s, i) => {
            const Icon = ICONS[s.icon] || Scissors
            return (
              <Reveal as="article" className="fserv card" key={s.name} delay={i * 0.08}>
                <div className="fserv__icon">
                  <Icon size={26} />
                </div>
                <span className="fserv__cat">{s.category}</span>
                <h3 className="fserv__name">{s.name}</h3>
                <p className="fserv__desc">{s.desc}</p>
                <div className="fserv__foot">
                  <span className="fserv__price">
                    {s.from && <em>from</em>} <span className="gold-text">${s.price}</span>
                  </span>
                  <span className="fserv__time">
                    <Clock size={13} /> {s.duration}
                  </span>
                </div>
                <Link to="/booking" className="fserv__link" aria-label={`Book ${s.name}`}>
                  Book <ArrowUpRight size={15} />
                </Link>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="fserv__all">
          <Link to="/services" className="btn btn--outline btn--lg">
            View Full Menu &amp; Pricing
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
