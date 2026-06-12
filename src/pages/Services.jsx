import { Link } from 'react-router-dom'
import {
  Scissors,
  Sparkles,
  Palette,
  Wand2,
  Flame,
  Crown,
  Clock,
  Calendar,
  Info,
} from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { serviceCategories } from '../data/services'
import './Services.css'

const ICONS = { Scissors, Sparkles, Palette, Wand2, Flame, Crown }

export default function Services() {
  return (
    <>
      <SEO
        title="Services & Pricing"
        description="Explore our full menu: haircuts & fades, beard trims, hot towel shaves, balayage, color, perms, threading and waxing. Premium grooming in Oxnard, CA."
        path="/services"
      />
      <PageHero
        eyebrow="Service Menu"
        title="Services &amp;"
        titleGold="Pricing"
        subtitle="A complete menu of barbering and beauty — for the modern gentleman and the discerning client."
        image="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Category quick-nav */}
      <div className="svc-nav">
        <div className="container svc-nav__inner">
          {serviceCategories.map((c) => (
            <a key={c.id} href={`#svc-${c.id}`} className="svc-nav__chip">
              {c.title}
            </a>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container svc-wrap">
          {serviceCategories.map((cat) => {
            const Icon = ICONS[cat.icon] || Scissors
            return (
              <Reveal as="div" className="svc-cat" id={`svc-${cat.id}`} key={cat.id}>
                <div className="svc-cat__head">
                  <div className="svc-cat__icon">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h2>{cat.title}</h2>
                    <p>{cat.blurb}</p>
                  </div>
                </div>

                <div className="svc-cat__list">
                  {cat.items.map((item) => (
                    <div className="svc-row" key={item.name}>
                      <div className="svc-row__main">
                        <h3>
                          {item.name}
                          {item.featured && <span className="svc-row__star">★</span>}
                        </h3>
                        <p>{item.desc}</p>
                        <span className="svc-row__time">
                          <Clock size={12} /> {item.duration}
                        </span>
                      </div>
                      <div className="svc-row__price">
                        {item.from && <em>from</em>}
                        <span className="gold-text">${item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            )
          })}

          <Reveal className="svc-note">
            <Info size={18} />
            <p>
              Prices are starting points and may vary with hair length, density
              and desired result. Your barber will confirm pricing at your
              complimentary consultation. Add-ons available in-studio.
            </p>
          </Reveal>

          <Reveal className="svc-book">
            <Link to="/booking" className="btn btn--gold btn--lg">
              <Calendar size={18} /> Book Your Appointment
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
