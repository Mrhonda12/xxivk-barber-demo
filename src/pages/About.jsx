import { Link } from 'react-router-dom'
import { Target, HeartHandshake, Gem, Users, ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { site } from '../data/site'
import './About.css'

const VALUES = [
  { icon: Target, title: 'Precision', desc: 'Every line, fade and shape executed with surgical attention to detail.' },
  { icon: HeartHandshake, title: 'Hospitality', desc: 'You’re a guest first. Great coffee, great conversation, zero rush.' },
  { icon: Gem, title: 'Craft', desc: 'Continual training and premium tools — we treat barbering as an art form.' },
  { icon: Users, title: 'Community', desc: 'Proudly built in Oxnard, for Ventura County. This is our home.' },
]

const TEAM = [
  { name: 'Hernán', role: 'Master Barber & Founder', tags: ['Fades', 'Shaves'], accent: '#d4af37' },
  { name: 'Sofia', role: 'Color & Balayage Specialist', tags: ['Color', 'Balayage'], accent: '#c9a227' },
  { name: 'Andre', role: 'Senior Barber', tags: ['Tapers', 'Designs'], accent: '#b8941f' },
  { name: 'Priya', role: 'Threading & Brow Artist', tags: ['Threading', 'Waxing'], accent: '#d8bd6a' },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="The story behind XXIVk Barber & Beauty Studio in Oxnard — master barbers, color specialists and a commitment to the gold standard in grooming."
        path="/about"
      />
      <PageHero
        eyebrow="Our Story"
        title="The Gold Standard,"
        titleGold="Crafted in Oxnard"
        subtitle="More than a barbershop — a studio built on precision, hospitality and an obsession with doing it right."
        image="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Story */}
      <section className="section about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__media">
            <SmartImage
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80"
              label="Inside XXIVk"
              ratio="4 / 5"
              className="about-story__img"
            />
          </Reveal>
          <Reveal className="about-story__copy" delay={0.1}>
            <span className="eyebrow">Est. {site.established}</span>
            <h2>
              Where the chair feels like a <span className="gold-text">throne.</span>
            </h2>
            <p>
              XXIVk began with a simple belief: a haircut should never feel like a
              transaction. It should feel like a ritual — a moment carved out of a
              busy week where you sit back, hand over the reins to a true craftsman,
              and walk out sharper than when you came in.
            </p>
            <p>
              The name says it all. <strong className="gold-text">24K</strong> — the
              purest form of gold, and the standard we hold ourselves to with every
              fade, shave, and color service. What started as one chair in Oxnard has
              grown into the area’s premier barber &amp; beauty studio, serving men,
              women and families across Ventura County.
            </p>
            <p>
              Today, our team of master barbers and stylists blends old-school
              technique with modern style — all under one black-and-gold roof.
            </p>
            <Link to="/booking" className="btn btn--gold mt-2">
              Experience It Yourself <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-alt">
        <div className="container">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our"
            titleGold="Values"
          />
          <div className="about-values">
            {VALUES.map((v, i) => (
              <Reveal className="about-value card" key={v.title} delay={i * 0.08}>
                <div className="about-value__icon">
                  <v.icon size={24} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The Craftsmen"
            title="Meet The"
            titleGold="Team"
            subtitle="Licensed, passionate and endlessly precise — the hands behind every XXIVk transformation."
          />
          <div className="about-team">
            {TEAM.map((m, i) => (
              <Reveal className="team-card" key={m.name} delay={i * 0.07}>
                <SmartImage
                  src={null}
                  label={m.name}
                  accent={m.accent}
                  ratio="1 / 1"
                  className="team-card__img"
                />
                <div className="team-card__body">
                  <h3>{m.name}</h3>
                  <span className="team-card__role">{m.role}</span>
                  <div className="team-card__tags">
                    {m.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
