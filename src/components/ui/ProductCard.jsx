import { useState } from 'react'
import { Heart, Plus, Check } from 'lucide-react'
import SmartImage from './SmartImage.jsx'
import StarRating from './StarRating.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useWishlist } from '../../context/WishlistContext.jsx'
import { productCategories } from '../../data/products'
import './ProductCard.css'

const catLabel = (id) =>
  productCategories.find((c) => c.id === id)?.label ?? id

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const wishlist = useWishlist()
  const liked = wishlist.has(product.id)

  const [variant, setVariant] = useState(
    product.options ? product.options[1] ?? product.options[0] : null
  )
  const [added, setAdded] = useState(false)

  const price = variant != null ? variant : product.price

  const add = () => {
    addItem(product, 1, variant)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="pcard">
      <div className="pcard__media">
        <SmartImage
          src={product.image}
          label={product.name}
          accent={product.accent}
          ratio="1 / 1"
        />
        {product.badge && (
          <span
            className={`pcard__badge ${
              product.badge === 'Sale' ? 'is-sale' : ''
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          className={`pcard__wish ${liked ? 'is-on' : ''}`}
          onClick={() => wishlist.toggle(product.id)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
        >
          <Heart size={18} />
        </button>
      </div>

      <div className="pcard__body">
        <div className="pcard__row">
          <StarRating rating={product.rating} size={13} />
          <span className="pcard__cat">{catLabel(product.category)}</span>
        </div>
        <h3 className="pcard__name">{product.name}</h3>
        <p className="pcard__short">{product.short}</p>

        {product.options && (
          <div className="pcard__variants" role="group" aria-label="Amount">
            {product.options.map((o) => (
              <button
                key={o}
                className={`pcard__variant ${variant === o ? 'is-on' : ''}`}
                onClick={() => setVariant(o)}
              >
                ${o}
              </button>
            ))}
          </div>
        )}

        <div className="pcard__foot">
          <div className="pcard__price">
            <span className="gold-text">${price}</span>
            {product.oldPrice && <s>${product.oldPrice}</s>}
          </div>
          <button
            className={`pcard__add ${added ? 'is-added' : ''}`}
            onClick={add}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <Check size={16} /> Added
              </>
            ) : (
              <>
                <Plus size={16} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
