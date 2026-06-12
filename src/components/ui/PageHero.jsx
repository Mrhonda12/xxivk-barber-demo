import Reveal from './Reveal.jsx'
import './PageHero.css'

export default function PageHero({ eyebrow, title, titleGold, subtitle, image }) {
  return (
    <section className="phero">
      <div className="phero__bg">
        {image && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        )}
        <div className="phero__scrim" />
      </div>
      <div className="glow glow--gold phero__glow" />

      <div className="container phero__inner">
        <Reveal>
          {eyebrow && <span className="eyebrow eyebrow--center">{eyebrow}</span>}
          <h1 className="phero__title">
            {title} {titleGold && <span className="gold-text">{titleGold}</span>}
          </h1>
          {subtitle && <p className="lead phero__sub">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  )
}
