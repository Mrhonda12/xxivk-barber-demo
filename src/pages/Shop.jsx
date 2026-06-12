import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Heart, Truck, ShieldCheck, BadgeCheck } from 'lucide-react'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import ProductCard from '../components/ui/ProductCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { products, productCategories } from '../data/products'
import { useWishlist } from '../context/WishlistContext.jsx'
import './Shop.css'

const TRUST = [
  { icon: Truck, label: 'Free shipping over $50' },
  { icon: BadgeCheck, label: '100% authentic products' },
  { icon: ShieldCheck, label: 'Secure checkout' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const wishlist = useWishlist()
  const [cat, setCat] = useState('all')
  const [showWish, setShowWish] = useState(params.get('view') === 'wishlist')

  const list = useMemo(() => {
    if (showWish) return products.filter((p) => wishlist.has(p.id))
    return cat === 'all' ? products : products.filter((p) => p.category === cat)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, showWish, wishlist.ids])

  const pickCategory = (id) => {
    setShowWish(false)
    setCat(id)
    if (params.get('view')) {
      params.delete('view')
      setParams(params, { replace: true })
    }
  }

  return (
    <>
      <SEO
        title="Shop"
        description="Shop premium grooming products and XXIVk merch — pomades, beard oil, shampoo, conditioner, apparel and gift cards. The studio, brought home."
        path="/shop"
      />
      <PageHero
        eyebrow="The XXIVk Shop"
        title="Premium Grooming,"
        titleGold="Delivered"
        subtitle="Salon-grade products and signature merch — everything you need to keep the gold standard going at home."
        image="https://images.unsplash.com/photo-1631730486784-9a8e76f4f9f3?auto=format&fit=crop&w=1600&q=80"
      />

      <div className="shop-trust">
        <div className="container shop-trust__inner">
          {TRUST.map((t) => (
            <span className="shop-trust__item" key={t.label}>
              <t.icon size={18} /> {t.label}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="shop-bar">
            <div className="shop-filters">
              {productCategories.map((c) => (
                <button
                  key={c.id}
                  className={`shop-filter ${!showWish && cat === c.id ? 'is-on' : ''}`}
                  onClick={() => pickCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <button
              className={`shop-filter shop-filter--wish ${showWish ? 'is-on' : ''}`}
              onClick={() => setShowWish((v) => !v)}
            >
              <Heart size={15} /> Wishlist
              {wishlist.count > 0 && <span className="shop-filter__count">{wishlist.count}</span>}
            </button>
          </div>

          {list.length === 0 ? (
            <div className="shop-empty">
              <Heart size={36} />
              <h3>
                {showWish ? 'Your wishlist is empty' : 'Nothing here yet'}
              </h3>
              <p>
                {showWish
                  ? 'Tap the heart on any product to save it for later.'
                  : 'Check back soon — new drops are on the way.'}
              </p>
              {showWish && (
                <button className="btn btn--gold" onClick={() => pickCategory('all')}>
                  Browse Products
                </button>
              )}
            </div>
          ) : (
            <div className="shop-grid">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.06} amount={0.05}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
