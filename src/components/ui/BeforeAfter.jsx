import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import SmartImage from './SmartImage.jsx'
import './BeforeAfter.css'

/** Draggable before/after comparison slider. */
export default function BeforeAfter({ before, after, label }) {
  const [pos, setPos] = useState(50)

  return (
    <figure className="ba">
      {/* Base layer = AFTER */}
      <div className="ba__layer">
        <SmartImage src={after} label={`${label} · after`} ratio="4 / 5" />
      </div>
      {/* Top layer = BEFORE, clipped from the left up to `pos` */}
      <div className="ba__layer ba__top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <SmartImage src={before} label={`${label} · before`} ratio="4 / 5" />
      </div>

      <span className="ba__tag ba__tag--before">Before</span>
      <span className="ba__tag ba__tag--after">After</span>

      <span className="ba__divider" style={{ left: `${pos}%` }}>
        <span className="ba__handle">
          <MoveHorizontal size={16} />
        </span>
      </span>

      <input
        className="ba__range"
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Reveal ${label} before and after`}
      />

      <figcaption className="ba__label">{label}</figcaption>
    </figure>
  )
}
