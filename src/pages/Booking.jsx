import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarCheck,
  Check,
  Phone,
  Clock,
  Scissors,
  MessageSquare,
  RotateCcw,
} from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import { serviceCategories } from '../data/services'
import { site } from '../data/site'
import './Booking.css'

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
]

const STEPS = [
  { n: '01', t: 'Pick your service', d: 'Choose what you’re in for and your ideal time.' },
  { n: '02', t: 'We confirm', d: 'A team member calls or texts to lock in your barber.' },
  { n: '03', t: 'Enjoy the chair', d: 'Show up, sit back, and leave looking your best.' },
]

const empty = { name: '', phone: '', email: '', service: '', date: '', time: '' }

export default function Booking() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    if (!/^[\d\s()+-]{7,}$/.test(form.phone)) er.phone = 'Enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email.'
    if (!form.service) er.service = 'Choose a service.'
    if (!form.date) er.date = 'Pick a date.'
    if (!form.time) er.time = 'Pick a time.'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    if (Object.keys(er).length) {
      setErrors(er)
      return
    }
    setSubmitted(form)
    setForm(empty)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const prettyDate = (d) =>
    d
      ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      : ''

  return (
    <>
      <SEO
        title="Book an Appointment"
        description="Book your appointment at XXIVk Barber & Beauty Studio in Oxnard. Choose your service, date and time — quick online booking, confirmed by our team."
        path="/booking"
      />
      <PageHero
        eyebrow="Reserve Your Chair"
        title="Book An"
        titleGold="Appointment"
        subtitle="Tell us what you need and when. We’ll confirm your spot personally."
        image="https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="section">
        <div className="container book">
          {/* Form / confirmation */}
          <div className="book__main">
            {submitted ? (
              <div className="book-confirm">
                <div className="book-confirm__icon">
                  <Check size={36} />
                </div>
                <h2>Request received, {submitted.name.split(' ')[0]}!</h2>
                <p>
                  Thanks for booking with XXIVk. We’ll reach out at{' '}
                  <strong>{submitted.phone}</strong> within business hours to
                  confirm your appointment.
                </p>
                <ul className="book-confirm__details">
                  <li>
                    <Scissors size={16} /> <span>{submitted.service}</span>
                  </li>
                  <li>
                    <CalendarCheck size={16} /> <span>{prettyDate(submitted.date)}</span>
                  </li>
                  <li>
                    <Clock size={16} /> <span>{submitted.time}</span>
                  </li>
                </ul>
                <div className="book-confirm__actions">
                  <button className="btn btn--gold" onClick={() => setSubmitted(null)}>
                    <RotateCcw size={16} /> Book Another
                  </button>
                  <a href={`tel:${site.phone.tel}`} className="btn btn--outline">
                    <Phone size={16} /> Call the Studio
                  </a>
                </div>
              </div>
            ) : (
              <form className="book-form" onSubmit={submit} noValidate>
                <h2 className="book-form__title">Appointment Details</h2>

                <div className="grid grid-2">
                  <div className="field">
                    <label htmlFor="name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      className={`input ${errors.name ? 'input--invalid' : ''}`}
                      placeholder="John Carter"
                      value={form.name}
                      onChange={update}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="phone">
                      Phone <span className="req">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={`input ${errors.phone ? 'input--invalid' : ''}`}
                      placeholder="(805) 555-0123"
                      value={form.phone}
                      onChange={update}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="email"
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
                  <label htmlFor="service">
                    Service <span className="req">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    className={`select ${errors.service ? 'select--invalid' : ''}`}
                    value={form.service}
                    onChange={update}
                  >
                    <option value="">Select a service…</option>
                    {serviceCategories.map((c) => (
                      <optgroup label={c.title} key={c.id}>
                        {c.items.map((i) => (
                          <option key={i.name} value={`${i.name} — ${i.from ? 'from ' : ''}$${i.price}`}>
                            {i.name} — {i.from ? 'from ' : ''}${i.price}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {errors.service && <span className="field-error">{errors.service}</span>}
                </div>

                <div className="grid grid-2">
                  <div className="field">
                    <label htmlFor="date">
                      Preferred Date <span className="req">*</span>
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={today}
                      className={`input ${errors.date ? 'input--invalid' : ''}`}
                      value={form.date}
                      onChange={update}
                    />
                    {errors.date && <span className="field-error">{errors.date}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="time">
                      Preferred Time <span className="req">*</span>
                    </label>
                    <select
                      id="time"
                      name="time"
                      className={`select ${errors.time ? 'select--invalid' : ''}`}
                      value={form.time}
                      onChange={update}
                    >
                      <option value="">Select a time…</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.time && <span className="field-error">{errors.time}</span>}
                  </div>
                </div>

                <button type="submit" className="btn btn--gold btn--lg btn--block book-form__submit">
                  <CalendarCheck size={18} /> Request Appointment
                </button>
                <p className="book-form__fineprint">
                  By booking you agree to our confirmation call/text. No charge until
                  your visit.
                </p>
              </form>
            )}
          </div>

          {/* Aside */}
          <aside className="book__aside">
            <div className="book-card">
              <h3>How It Works</h3>
              <ol className="book-steps">
                {STEPS.map((s) => (
                  <li key={s.n}>
                    <span className="book-steps__num">{s.n}</span>
                    <div>
                      <strong>{s.t}</strong>
                      <p>{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="book-card">
              <h3>
                <Clock size={18} /> Studio Hours
              </h3>
              <ul className="book-hours">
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

            <div className="book-card book-card--cta">
              <MessageSquare size={22} />
              <p>Prefer to talk to a human?</p>
              <a href={`tel:${site.phone.tel}`} className="btn btn--outline btn--block">
                <Phone size={16} /> {site.phone.display}
              </a>
              <Link to="/contact" className="book-card__link">
                Or send us a message →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
