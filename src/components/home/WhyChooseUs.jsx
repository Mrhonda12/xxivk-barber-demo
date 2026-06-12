import { Link } from 'react-router-dom'
import { Crown, Sparkles, CalendarCheck, ShieldCheck, ArrowRight } from 'lucide-react'
import SmartImage from '../ui/SmartImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import './WhyChooseUs.css'

const FEATURES = [
  {
    icon: Crown,
    title: 'Master Craftsmen',
    desc: 'Licensed barbers & stylists with a decade-plus of chair time. Precision is our baseline.',
  },
  {
    icon: Sparkles,
    title: 'Salon-Grade Products',
    desc: 'We use — and sell — only premium grooming products. No shortcuts, ever.',
  },
  {
    icon: CalendarCheck,
    title: 'Effortless Booking',
    desc: 'Reserve your chair online in seconds. Walk-ins welcome whenever we have an opening.',
  },
  {
    icon: ShieldCheck,
    title: 'Immaculate Studio',
    desc: 'Tools sanitized between every client. A clean, refined space you can feel good in.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section bg-alt why">
      <div className="container why__inner">
        <Reveal className="why__media">
          <SmartImage
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80"
            label="The XXIVk Studio"
            ratio="4 / 5"
            className="why__img"
          />
          <div className="why__badge">
            <span className="why__badge-num gold-text">Est.<br />2019</span>
            <span className="why__badge-text">Oxnard&apos;s premier grooming studio</span>
          </div>
        </Reveal>

        <div className="why__content">
          <Reveal>
            <span className="eyebrow">Why XXIVk</span>
            <h2>
              A cut above. <span className="gold-text">By design.</span>
            </h2>
            <p className="lead why__lead">
              We built XXIVk for people who refuse to settle. From the first
              consultation to the final hot-towel finish, every detail is
              engineered to make you look — and feel — like the best version of
              yourself.
            </p>
          </Reveal>

          <div className="why__features">
            {FEATURES.map((f, i) => (
              <Reveal className="why__feature" key={f.title} delay={i * 0.08}>
                <div className="why__feature-icon">
                  <f.icon size={22} />
                </div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <Link to="/about" className="btn btn--gold mt-2">
              Our Story <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
