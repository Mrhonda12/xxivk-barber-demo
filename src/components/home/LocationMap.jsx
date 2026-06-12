import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Navigation, Calendar } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { site } from '../../data/site'
import './LocationMap.css'

export default function LocationMap() {
  return (
    <section className="section bg-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit The"
          titleGold="Studio"
          subtitle="Easy to reach in north Oxnard, with parking right at the door."
        />

        <div className="locmap">
          <Reveal className="locmap__map">
            <iframe
              src={site.maps.embed}
              title="Map to XXIVk Barber & Beauty Studio"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          <Reveal className="locmap__info" delay={0.1}>
            <h3>XXIVk Barber &amp; Beauty Studio</h3>
            <ul className="locmap__list">
              <li>
                <MapPin size={18} />
                <span>
                  {site.address.street} {site.address.suite}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </li>
              <li>
                <Phone size={18} />
                <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
              </li>
              <li>
                <Clock size={18} />
                <span>
                  Mon–Fri: 9:00 AM – 6:00 PM
                  <br />
                  Sat: 9:00 AM – 5:00 PM · Sun: Closed
                </span>
              </li>
            </ul>

            <div className="locmap__actions">
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn--gold btn--block"
              >
                <Navigation size={16} /> Get Directions
              </a>
              <Link to="/booking" className="btn btn--outline btn--block">
                <Calendar size={16} /> Book a Chair
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
