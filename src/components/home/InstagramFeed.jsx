import { Instagram } from 'lucide-react'
import SmartImage from '../ui/SmartImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import { site } from '../../data/site'
import './InstagramFeed.css'

const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`

const POSTS = [
  { id: 'photo-1599351431202-1e0f0137899a', label: 'Fresh Fade' },
  { id: 'photo-1521590832167-7bcbfaa6381f', label: 'Beard Goals' },
  { id: 'photo-1605497788044-5a32c7078486', label: 'The Ritual' },
  { id: 'photo-1503443207922-dff7d543fd0e', label: 'Line-Up' },
  { id: 'photo-1622286342621-4bd786c2447c', label: 'Classic Cut' },
  { id: 'photo-1560869713-7d0a29430803', label: 'Color Day' },
]

export default function InstagramFeed() {
  return (
    <section className="section ig">
      <div className="container">
        <div className="ig__head">
          <div>
            <span className="eyebrow">Follow The Journey</span>
            <h2>
              <span className="gold-text">@xxivkbarber</span>
            </h2>
          </div>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn--gold"
          >
            <Instagram size={18} /> Follow Us
          </a>
        </div>

        <div className="ig__grid">
          {POSTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} amount={0.1}>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="ig__item"
              >
                <SmartImage src={u(p.id)} label={p.label} ratio="1 / 1" />
                <span className="ig__overlay">
                  <Instagram size={26} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
