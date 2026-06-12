import { useState } from 'react'
import './SmartImage.css'

/**
 * Image with an always-on-brand fallback.
 * - Renders a branded gold/black placeholder while loading and if the
 *   source fails (or when `src` is null) — the layout is never broken.
 */
export default function SmartImage({
  src,
  alt = '',
  label,
  ratio = '3 / 4',
  accent = '#d4af37',
  className = '',
  eager = false,
}) {
  const [status, setStatus] = useState(src ? 'loading' : 'placeholder')
  const broken = status === 'placeholder' || status === 'error'

  return (
    <div
      className={`smart-img ${className}`}
      style={{ aspectRatio: ratio, '--accent': accent }}
    >
      {!broken && src && (
        <img
          src={src}
          alt={alt || label || ''}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`smart-img__img ${status === 'loaded' ? 'is-loaded' : ''}`}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}

      {status !== 'loaded' && (
        <div className="smart-img__ph" aria-hidden="true">
          <span className="smart-img__mark">
            XXIV<i>k</i>
          </span>
          {label && <span className="smart-img__label">{label}</span>}
        </div>
      )}
    </div>
  )
}
