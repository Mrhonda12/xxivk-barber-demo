import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Check,
  Instagram,
  Facebook,
  Navigation,
} from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import { site } from '../data/site'
import './Contact.css'

const empty = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email.'
    if (form.message.trim().length < 10) er.message = 'Tell us a little more (10+ characters).'
    if (Object.keys(er).length) {
      setErrors(er)
      return
    }
    setSent(true)
    setForm(empty)
  }

  const INFO = [
    {
      icon: MapPin,
      title: 'Visit',
      lines: [`${site.address.street} ${site.address.suite}`, `${site.address.city}, ${site.address.state} ${site.address.zip}`],
      href: site.maps.directions,
    },
    { icon: Phone, title: 'Call', lines: [site.phone.display], href: `tel:${site.phone.tel}` },
    { icon: Mail, title: 'Email', lines: [site.email], href: `mailto:${site.email}` },
  ]

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with XXIVk Barber & Beauty Studio in Oxnard, CA. Call, email or visit us at 2860 Vineyard Ave Suite C. Hours, map and contact form inside."
        path="/contact"
      />
      <PageHero
        eyebrow="Say Hello"
        title="Get In"
        titleGold="Touch"
        subtitle="Questions, group bookings, or product inquiries — we’d love to hear from you."
        image="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="section">
        <div className="container contact">
          {/* Info column */}
          <div className="contact__info">
            <div className="contact-cards">
              {INFO.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.title === 'Visit' ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  className="contact-card"
                >
                  <div className="contact-card__icon">
                    <c.icon size={20} />
                  </div>
                  <div>
                    <span className="contact-card__title">{c.title}</span>
                    {c.lines.map((l) => (
                      <span className="contact-card__line" key={l}>
                        {l}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-hours">
              <h3>
                <Clock size={18} /> Hours
              </h3>
              <ul>
                {site.hours.map((h) => (
                  <li key={h.day}>
                    <span>{h.day}</span>
                    <span className={h.close ? '' : 'is-closed'}>
                      {h.close ? `${h.open} – ${h.close}` : 'Closed'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-social">
              <a href={site.social.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href={site.maps.directions} target="_blank" rel="noreferrer noopener" aria-label="Directions">
                <Navigation size={18} />
              </a>
            </div>
          </div>

          {/* Form column */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact-sent">
                <div className="contact-sent__icon">
                  <Check size={34} />
                </div>
                <h2>Message sent!</h2>
                <p>
                  Thanks for reaching out. We’ll get back to you within one
                  business day. For anything urgent, give us a call.
                </p>
                <button className="btn btn--outline" onClick={() => setSent(false)}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit} noValidate>
                <h2>Send a Message</h2>
                <div className="grid grid-2">
                  <div className="field">
                    <label htmlFor="c-name">
                      Name <span className="req">*</span>
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      className={`input ${errors.name ? 'input--invalid' : ''}`}
                      placeholder="Your name"
                      value={form.name}
                      onChange={update}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">Phone</label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      className="input"
                      placeholder="(optional)"
                      value={form.phone}
                      onChange={update}
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="c-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    className={`input ${errors.email ? 'input--invalid' : ''}`}
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={update}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="field">
                  <label htmlFor="c-message">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    className={`textarea ${errors.message ? 'textarea--invalid' : ''}`}
                    placeholder="How can we help?"
                    value={form.message}
                    onChange={update}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn btn--gold btn--lg btn--block">
                  <Send size={17} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="container">
          <div className="contact-map">
            <iframe
              src={site.maps.embed}
              title="Map to XXIVk Barber & Beauty Studio"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
