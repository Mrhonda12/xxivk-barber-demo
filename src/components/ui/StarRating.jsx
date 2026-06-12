import { Star } from 'lucide-react'
import './StarRating.css'

export default function StarRating({ rating = 5, size = 16, showValue = false }) {
  const rounded = Math.round(rating)
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rounded ? 'stars__on' : 'stars__off'}
          strokeWidth={1.5}
        />
      ))}
      {showValue && <span className="stars__value">{rating.toFixed(1)}</span>}
    </span>
  )
}
