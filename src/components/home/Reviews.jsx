import { Quote } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import StarRating from '../ui/StarRating.jsx'
import Reveal from '../ui/Reveal.jsx'
import { reviews, reviewSummary } from '../../data/reviews'
import './Reviews.css'

export default function Reviews() {
  return (
    <section className="section reviews">
      <div className="container">
        <SectionHeading
          eyebrow="Loved in Oxnard"
          title="What Our Clients"
          titleGold="Are Saying"
        />

        <div className="reviews__layout">
          {/* Google summary */}
          <Reveal className="reviews__summary">
            <div className="reviews__g">
              <span className="reviews__g-mark" aria-hidden="true">G</span>
              <span>Google Reviews</span>
            </div>
            <div className="reviews__score gold-text">{reviewSummary.rating}</div>
            <StarRating rating={reviewSummary.rating} size={20} />
            <p>
              Based on <strong>{reviewSummary.count}+</strong> verified reviews
            </p>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn--outline btn--sm"
            >
              Read all reviews
            </a>
          </Reveal>

          {/* Review cards */}
          <div className="reviews__grid">
            {reviews.slice(0, 4).map((r, i) => (
              <Reveal className="review card" key={r.name} delay={i * 0.08}>
                <Quote className="review__quote" size={30} />
                <StarRating rating={r.rating} size={15} />
                <p className="review__text">“{r.text}”</p>
                <div className="review__author">
                  <span className="review__avatar">{r.initials}</span>
                  <span>
                    <strong>{r.name}</strong>
                    <em>
                      {r.source} · {r.date}
                    </em>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
